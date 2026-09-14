/**
 * Places double lesson blocks into the timetable matrix while enforcing:
 * 1. Stream slot availability
 * 2. Multi-teacher clash prevention across streams
 * 3. Break/Lunch boundaries
 */
export function placeDoubleLessons(
  timetable,
  stream,
  lessonPool,
  globalTeacherSchedule,
  periods,
  days
) {
  const doubleLessons = lessonPool.filter((l) => l.isDouble);

  // Helper: Verifies whether all assigned teachers are free
  const areTeachersFree = (teachers, day, periodIdx) => {
    if (!teachers || teachers.length === 0) return true;
    return teachers.every((teacher) => {
      return !globalTeacherSchedule[teacher]?.[day]?.[periodIdx];
    });
  };

  // Helper: Books all assigned teachers into the global schedule
  const bookTeachers = (teachers, day, periodIdx, streamName) => {
    if (!teachers) return;
    teachers.forEach((teacher) => {
      if (!globalTeacherSchedule[teacher]) {
        globalTeacherSchedule[teacher] = {};
      }
      if (!globalTeacherSchedule[teacher][day]) {
        globalTeacherSchedule[teacher][day] = {};
      }
      globalTeacherSchedule[teacher][day][periodIdx] = streamName;
    });
  };

  doubleLessons.forEach((lesson) => {
    let placed = false;

    for (const day of days) {
      if (placed) break;

      const daySlots = timetable[day];
      if (!daySlots) continue;

      for (let i = 0; i < daySlots.length - 1; i++) {
        const slot1 = daySlots[i];
        const slot2 = daySlots[i + 1];

        // Ensure periods do not cross break times if flagged
        if (periods[i]?.isBreak || periods[i + 1]?.isBreak) continue;

        // Slot availability check
        if (slot1.locked || slot2.locked || slot1.subject || slot2.subject) {
          continue;
        }

        // Teacher availability check
        const free1 = areTeachersFree(lesson.teachers, day, i);
        const free2 = areTeachersFree(lesson.teachers, day, i + 1);

        if (free1 && free2) {
          // Assign to stream timetable
          const lessonData = {
            subject: lesson.display,
            teacher: lesson.teacher,
            stream: stream,
            isDouble: true,
            isGroup: !!lesson.isGroup
          };

          daySlots[i] = { ...slot1, ...lessonData };
          daySlots[i + 1] = { ...slot2, ...lessonData };

          // Record in global teacher matrix
          bookTeachers(lesson.teachers, day, i, stream);
          bookTeachers(lesson.teachers, day, i + 1, stream);

          placed = true;
          i++; // Skip the second period slot of this placed double lesson
          break;
        }
      }
    }
  });
}