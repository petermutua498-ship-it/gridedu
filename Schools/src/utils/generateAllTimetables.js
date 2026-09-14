import { buildLessonPool } from "./buildLessonPool";
import { placeActivities } from "./placeActivities";
import { placeBlockedPeriods } from "./placeBlockedPeriods";

export function generateAllTimetables(
  streams,
  classSubjectLoad,
  teacherSubjects,
  periods,
  days,
  scheduledActivities = [],
  blockedPeriods = []
) {
  // 1. Initialize Timetable Grids per Stream
  const streamTimetables = {};
  streams.forEach((st) => {
    streamTimetables[st] = {};
    days.forEach((day) => {
      streamTimetables[st][day] = new Array(periods.length).fill(null);
    });
  });

  // Global schedule to track teacher bookings: globalTeacherSchedule[teacherName][day][periodIndex] = streamName
  const globalTeacherSchedule = {};

  // Helper: Checks if ALL teachers in an array/string are available at (day, pIdx)
  const isTeacherFree = (teachers, day, pIdx) => {
    if (!teachers) return true;
    const list = Array.isArray(teachers) ? teachers : [teachers];
    return list.every((t) => !t || !globalTeacherSchedule[t]?.[day]?.[pIdx]);
  };

  // Helper: Books all listed teachers for a specific stream at (day, pIdx)
  const bookTeacher = (teachers, day, pIdx, stream) => {
    if (!teachers) return;
    const list = Array.isArray(teachers) ? teachers : [teachers];

    list.forEach((t) => {
      if (!t) return;
      if (!globalTeacherSchedule[t]) globalTeacherSchedule[t] = {};
      if (!globalTeacherSchedule[t][day]) globalTeacherSchedule[t][day] = {};
      globalTeacherSchedule[t][day][pIdx] = stream;
    });
  };

  // 2. Pre-fill Activities & Blocked Slots
  streams.forEach((st) => {
    placeActivities(streamTimetables[st], st, periods, days, scheduledActivities);
    if (typeof placeBlockedPeriods === "function") {
      placeBlockedPeriods(streamTimetables[st], st, periods, days, blockedPeriods);
    }
  });

  // 3. Build Lesson Pools for All Streams
  const streamPools = {};
  streams.forEach((st) => {
    streamPools[st] = buildLessonPool(st, classSubjectLoad, teacherSubjects);
  });

  // 4. STEP A: Place Grouped Electives (Synchronized Across Streams)
  alignGroupedSubjects(
    streams,
    streamPools,
    streamTimetables,
    isTeacherFree,
    bookTeacher,
    periods,
    days
  );

  // 5. STEP B: Place Remaining Double Lessons Stream-by-Stream
  streams.forEach((st) => {
    const doublePool = streamPools[st].filter((l) => l.isDouble && !l.placed);

    doublePool.forEach((lesson) => {
      let placed = false;
      for (const day of days) {
        if (placed) break;
        for (let p = 0; p < periods.length - 1; p++) {
          const slot1Empty = streamTimetables[st][day][p] === null;
          const slot2Empty = streamTimetables[st][day][p + 1] === null;
          const teachersFree = isTeacherFree(lesson.teachers, day, p) && isTeacherFree(lesson.teachers, day, p + 1);

          if (slot1Empty && slot2Empty && teachersFree) {
            const entry = {
              subject: lesson.display,
              teacher: lesson.teacher || (lesson.teachers ? lesson.teachers.join(" / ") : ""),
              isDouble: true
            };

            streamTimetables[st][day][p] = entry;
            streamTimetables[st][day][p + 1] = entry;

            bookTeacher(lesson.teachers, day, p, st);
            bookTeacher(lesson.teachers, day, p + 1, st);

            lesson.placed = true;
            placed = true;
          }
        }
      }
    });
  });

  // 6. STEP C: Place Remaining Single Lessons Stream-by-Stream
  streams.forEach((st) => {
    const singlePool = streamPools[st].filter((l) => !l.isDouble && !l.placed);

    singlePool.forEach((lesson) => {
      let placed = false;
      for (const day of days) {
        if (placed) break;
        for (let p = 0; p < periods.length; p++) {
          const slotEmpty = streamTimetables[st][day][p] === null;
          const teachersFree = isTeacherFree(lesson.teachers, day, p);

          // Prevent placing the same subject more than twice in one day per stream
          const countToday = streamTimetables[st][day].filter(
            (slot) => slot && slot.subject === lesson.display
          ).length;

          if (slotEmpty && teachersFree && countToday < 2) {
            const entry = {
              subject: lesson.display,
              teacher: lesson.teacher || (lesson.teachers ? lesson.teachers.join(" / ") : ""),
              isDouble: false
            };

            streamTimetables[st][day][p] = entry;
            bookTeacher(lesson.teachers, day, p, st);

            lesson.placed = true;
            placed = true;
          }
        }
      }
    });
  });

  // 7. Extract Teacher Master View
  const teacherTimetables = buildTeacherTimetables(
    globalTeacherSchedule,
    streamTimetables,
    days,
    periods
  );

  return {
    studentTimetables: streamTimetables,
    teacherTimetables: teacherTimetables
  };
}

/**
 * Synchronizes Grouped Elective Blocks Across Multiple Streams
 */
function alignGroupedSubjects(
  streams,
  streamPools,
  streamTimetables,
  isTeacherFree,
  bookTeacher,
  periods,
  days
) {
  // Collect all grouped lessons from pools
  const groupedLessons = [];
  streams.forEach((st) => {
    (streamPools[st] || []).forEach((item) => {
      if (item.isGroup && !item.placed) {
        groupedLessons.push(item);
      }
    });
  });

  // Group by unique groupId
  const groupMap = {};
  groupedLessons.forEach((item) => {
    if (!groupMap[item.groupId]) {
      groupMap[item.groupId] = [];
    }
    groupMap[item.groupId].push(item);
  });

  // Place each group across all participating streams
  Object.keys(groupMap).forEach((groupId) => {
    const items = groupMap[groupId];
    
    items.forEach((groupItem) => {
      if (groupItem.placed) return;

      // Find all items sharing this exact lesson instance across streams
      const siblingItems = items.filter(
        (i) => i.isDouble === groupItem.isDouble && !i.placed
      );
      const participatingStreams = siblingItems.map((i) => i.stream);

      let placed = false;

      for (const day of days) {
        if (placed) break;

        const maxP = groupItem.isDouble ? periods.length - 1 : periods.length;

        for (let p = 0; p < maxP; p++) {
          // Check if ALL participating streams have empty slots
          const streamsFree = participatingStreams.every((st) => {
            const s1 = streamTimetables[st][day][p] === null;
            const s2 = groupItem.isDouble ? streamTimetables[st][day][p + 1] === null : true;
            return s1 && s2;
          });

          // Check if ALL teachers involved in the option block are free
          const teachersFree =
            isTeacherFree(groupItem.teachers, day, p) &&
            (groupItem.isDouble ? isTeacherFree(groupItem.teachers, day, p + 1) : true);

          if (streamsFree && teachersFree) {
            participatingStreams.forEach((st) => {
              const entry = {
                subject: groupItem.display,
                isGrouped: true,
                options: groupItem.options || []
              };

              streamTimetables[st][day][p] = entry;
              if (groupItem.isDouble) {
                streamTimetables[st][day][p + 1] = entry;
              }
            });

            // Book teachers globally
            bookTeacher(groupItem.teachers, day, p, participatingStreams.join(", "));
            if (groupItem.isDouble) {
              bookTeacher(groupItem.teachers, day, p + 1, participatingStreams.join(", "));
            }

            siblingItems.forEach((i) => (i.placed = true));
            placed = true;
          }
        }
      }
    });
  });
}

/**
 * Transposes Stream Schedule to build individual Teacher Timetables
 */
function buildTeacherTimetables(globalTeacherSchedule, streamTimetables, days, periods) {
  const teacherView = {};

  Object.keys(globalTeacherSchedule).forEach((teacher) => {
    teacherView[teacher] = {};
    days.forEach((day) => {
      teacherView[teacher][day] = new Array(periods.length).fill(null);
      periods.forEach((_, pIdx) => {
        const stream = globalTeacherSchedule[teacher]?.[day]?.[pIdx];
        if (stream) {
          // Resolve individual subject name if single, or display text
          const slotData = streamTimetables[stream]?.[day]?.[pIdx];
          teacherView[teacher][day][pIdx] = {
            stream: stream,
            subject: slotData?.subject || "Assigned"
          };
        }
      });
    });
  });

  return teacherView;
}

export { generateAllTimetables as generateTimetable };