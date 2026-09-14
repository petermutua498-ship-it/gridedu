/**
 * Builds a normalized lesson pool for a given stream, handling both
 * single subjects and elective subject groups dynamically.
 */
export function buildLessonPool(stream, classSubjectLoad, teacherSubjects) {
  const lessonPool = [];
  const load = classSubjectLoad[stream] || [];

  load.forEach((item) => {
    // -----------------------
    // 1. SINGLE SUBJECT
    // -----------------------
    if (typeof item === "string" || item.type === "single") {
      const subject = typeof item === "string" ? item : item.subject;

      const assignment = teacherSubjects.find(
        (t) => t.subject === subject && (t.streams || []).includes(stream)
      );

      if (!assignment) return;

      const totalLessons = Number(assignment.lessons || 0);
      const doublesCount = Number(assignment.doubles || 0);

      // Add double lesson blocks
      for (let d = 0; d < doublesCount; d++) {
        lessonPool.push({
          id: `${stream}_${subject}_dbl_${d}`,
          display: subject,
          subject,
          teachers: assignment.teacher ? [assignment.teacher] : [],
          teacher: assignment.teacher || "",
          isDouble: true,
          isGroup: false,
          stream
        });
      }

      // Add remaining single lessons
      const remainingSingles = totalLessons - doublesCount * 2;
      for (let s = 0; s < Math.max(0, remainingSingles); s++) {
        lessonPool.push({
          id: `${stream}_${subject}_sgl_${s}`,
          display: subject,
          subject,
          teachers: assignment.teacher ? [assignment.teacher] : [],
          teacher: assignment.teacher || "",
          isDouble: false,
          isGroup: false,
          stream
        });
      }
    }

    // -----------------------
    // 2. GROUPED SUBJECTS (ELECTIVES)
    // -----------------------
    else if (item.type === "group") {
      const teachers = [];
      const options = [];
      let maxLessons = 0;
      let maxDoubles = 0;

      item.subjects.forEach((subj) => {
        const assignment = teacherSubjects.find(
          (t) => t.subject === subj && (t.streams || []).includes(stream)
        );

        if (assignment) {
          if (assignment.teacher && !teachers.includes(assignment.teacher)) {
            teachers.push(assignment.teacher);
          }
          options.push({
            subject: subj,
            teacher: assignment.teacher || ""
          });

          maxLessons = Math.max(maxLessons, Number(assignment.lessons || 0));
          maxDoubles = Math.max(maxDoubles, Number(assignment.doubles || 0));
        }
      });

      // Group Identifier for synchronized scheduling across streams
      const groupId = item.id || item.groupId || `group_${item.subjects.join("_")}`;

      // Double lesson blocks for the group
      for (let d = 0; d < maxDoubles; d++) {
        lessonPool.push({
          id: `${stream}_${groupId}_dbl_${d}`,
          groupId,
          display: item.subjects.join(" / "),
          subjects: item.subjects,
          options,
          teachers, // Array of individual teacher IDs/names for accurate constraint checking
          isDouble: true,
          isGroup: true,
          stream
        });
      }

      // Single lessons for the group
      const remainingSingles = maxLessons - maxDoubles * 2;
      for (let s = 0; s < Math.max(0, remainingSingles); s++) {
        lessonPool.push({
          id: `${stream}_${groupId}_sgl_${s}`,
          groupId,
          display: item.subjects.join(" / "),
          subjects: item.subjects,
          options,
          teachers,
          isDouble: false,
          isGroup: true,
          stream
        });
      }
    }
  });

  return lessonPool;
}

