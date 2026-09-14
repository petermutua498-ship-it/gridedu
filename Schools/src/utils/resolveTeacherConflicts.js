/**
 * GRIDEDU CONFLICT RESOLVER & LESSON SWAPPER
 * Resolves unplaced unassigned lessons by performing ripple-swaps
 * across open stream slots without violating teacher or double-lesson constraints.
 */
export function resolveTeacherConflicts(
  streamTimetables,
  globalTeacherSchedule,
  unplacedLessons,
  periods,
  days
) {
  if (!unplacedLessons || unplacedLessons.length === 0) {
    return { streamTimetables, resolvedCount: 0 };
  }

  let resolvedCount = 0;

  // Helper: Checks if all teachers assigned to a lesson are free at day + pIdx
  const areTeachersFree = (teachers, day, pIdx) => {
    if (!teachers || teachers.length === 0) return true;
    return teachers.every(
      (teacher) => !globalTeacherSchedule[teacher]?.[day]?.[pIdx]
    );
  };

  // Helper: Moves a teacher booking in the global schedule
  const moveTeacherBooking = (teachers, day, oldPIdx, newPIdx, stream) => {
    teachers.forEach((teacher) => {
      if (globalTeacherSchedule[teacher]?.[day]) {
        delete globalTeacherSchedule[teacher][day][oldPIdx];
        globalTeacherSchedule[teacher][day][newPIdx] = stream;
      }
    });
  };

  unplacedLessons.forEach((unplaced) => {
    const stream = unplaced.stream;
    const timetable = streamTimetables[stream];
    if (!timetable) return;

    let targetPlaced = false;

    // STEP 1: Scan for an open empty slot in this stream where teachers are busy,
    // and attempt to swap the occupying teacher's lesson elsewhere.
    for (const day of days) {
      if (targetPlaced) break;

      const daySlots = timetable[day];
      if (!daySlots) continue;

      for (let pIdx = 0; pIdx < daySlots.length; pIdx++) {
        const targetSlot = daySlots[pIdx];

        // Must be an empty, non-locked slot
        if (targetSlot.locked || targetSlot.subject) continue;

        // Find candidate swap slots on the SAME day that have a single lesson placed
        for (let candidateIdx = 0; candidateIdx < daySlots.length; candidateIdx++) {
          if (candidateIdx === pIdx) continue;

          const candidateSlot = daySlots[candidateIdx];

          // Cannot swap locked slots or double lessons (to preserve double integrity)
          if (
            candidateSlot.locked ||
            !candidateSlot.subject ||
            candidateSlot.isDouble
          ) {
            continue;
          }

          const existingTeachers = candidateSlot.teachers || [candidateSlot.teacher];

          // CHECK SWAP FEASIBILITY:
          // 1. Can existing lesson move to targetSlot (pIdx)?
          const canExistingMove = areTeachersFree(existingTeachers, day, pIdx);

          // 2. Can unplaced lesson take candidateSlot (candidateIdx)?
          // Temporarily release existing teacher to re-check availability
          const unplacedTeachers = unplaced.teachers || [unplaced.teacher];
          
          existingTeachers.forEach((t) => {
            if (globalTeacherSchedule[t]?.[day]) {
              delete globalTeacherSchedule[t][day][candidateIdx];
            }
          });

          const canUnplacedMove = areTeachersFree(unplacedTeachers, day, candidateIdx);

          if (canExistingMove && canUnplacedMove) {
            // EXECUTE SWAP
            // A. Move Existing Lesson -> targetSlot (pIdx)
            daySlots[pIdx] = {
              ...targetSlot,
              subject: candidateSlot.subject,
              teacher: candidateSlot.teacher,
              teachers: candidateSlot.teachers,
              stream: stream,
              isDouble: false,
              isGroup: candidateSlot.isGroup
            };

            moveTeacherBooking(existingTeachers, day, candidateIdx, pIdx, stream);

            // B. Place Unplaced Lesson -> candidateSlot (candidateIdx)
            daySlots[candidateIdx] = {
              ...candidateSlot,
              subject: unplaced.display,
              teacher: unplaced.teacher,
              teachers: unplacedTeachers,
              stream: stream,
              isDouble: false,
              isGroup: unplaced.isGroup
            };

            unplacedTeachers.forEach((t) => {
              if (!globalTeacherSchedule[t]) globalTeacherSchedule[t] = {};
              if (!globalTeacherSchedule[t][day]) globalTeacherSchedule[t][day] = {};
              globalTeacherSchedule[t][day][candidateIdx] = stream;
            });

            targetPlaced = true;
            resolvedCount++;
            break;
          } else {
            // Revert temporary deletion if swap wasn't possible
            existingTeachers.forEach((t) => {
              if (!globalTeacherSchedule[t]) globalTeacherSchedule[t] = {};
              if (!globalTeacherSchedule[t][day]) globalTeacherSchedule[t][day] = {};
              globalTeacherSchedule[t][day][candidateIdx] = stream;
            });
          }
        }
      }
    }
  });

  return {
    streamTimetables,
    resolvedCount
  };
}