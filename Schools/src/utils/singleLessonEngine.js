/**
 * Places single lesson units into remaining open slots while enforcing:
 * 1. Global teacher clash checks
 * 2. Daily subject frequency limits (max 2 per day)
 */
export function placeSingleLessons(
  timetable,
  stream,
  lessonPool,
  globalTeacherSchedule,
  days
) {
  const singleLessons = lessonPool.filter((l) => !l.isDouble);

  const isTeacherFree = (teachers, day, periodIdx) => {
    if (!teachers || teachers.length === 0) return true;
    return teachers.every((teacher) => {
      return !globalTeacherSchedule[teacher]?.[day]?.[periodIdx];
    });
  };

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

  singleLessons.forEach((lesson) => {
    let placed = false;

    for (const day of days) {
      if (placed) break;

      const daySlots = timetable[day];
      if (!daySlots) continue;

      // Restrict subject frequency per day to prevent grouping single lessons excessively
      const countToday = daySlots.filter(
        (slot) => slot && slot.subject === lesson.display
      ).length;

      if (countToday >= 2) continue;

      for (let pIdx = 0; pIdx < daySlots.length; pIdx++) {
        const slot = daySlots[pIdx];

        if (slot.locked || slot.subject) continue;

        if (isTeacherFree(lesson.teachers, day, pIdx)) {
          daySlots[pIdx] = {
            ...slot,
            subject: lesson.display,
            teacher: lesson.teacher,
            stream: stream,
            isDouble: false,
            isGroup: !!lesson.isGroup
          };

          bookTeachers(lesson.teachers, day, pIdx, stream);
          placed = true;
          break;
        }
      }
    }
  });
}