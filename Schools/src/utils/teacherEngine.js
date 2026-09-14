// =========================================
// GRIDEDU TEACHER TIMETABLE ENGINE
// =========================================

export function buildTeacherTimetables(
    classTimetable,
    teacherSubjects = []
) {

    const teacherTimetable = {};

    // -----------------------------------------
    // Helper: find teachers for a subject
    // -----------------------------------------
    function getTeachers(stream, subject) {

        const teachers = [];

        teacherSubjects.forEach(assignment => {

            const assignedStreams =
                assignment.streams || [];

            if (
                assignedStreams.includes(stream) &&
                assignment.subject === subject
            ) {
                teachers.push(assignment.teacher);
            }

        });

        return [...new Set(teachers)];
    }

    // -----------------------------------------
    // Loop through classes
    // -----------------------------------------
    Object.keys(classTimetable || {}).forEach(stream => {

        const week = classTimetable[stream];

        Object.keys(week || {}).forEach(day => {

            const periods = week[day] || [];

            periods.forEach(slot => {

                if (!slot)
                    return;

                if (!slot.subject)
                    return;

                // ---------------------------------
                // Determine teachers
                // ---------------------------------

                let teachers = [];

                // If the slot already contains teacher
                if (slot.teacher) {

                    teachers.push(slot.teacher);

                }

                // ---------------------------------
                // Also check teacher assignments
                // ---------------------------------

                const assignedTeachers =
                    getTeachers(
                        stream,
                        slot.subject
                    );

                teachers.push(
                    ...assignedTeachers
                );

                teachers = [
                    ...new Set(teachers)
                ];

                // ---------------------------------
                // No teacher found
                // ---------------------------------

                if (teachers.length === 0) {
                    return;
                }

                // ---------------------------------
                // GROUPED / STROKED SUBJECT
                // ---------------------------------
                //
                // Example:
                //
                // Physics/Biology
                //
                // Physics teacher gets:
                // Physics
                //
                // Biology teacher gets:
                // Biology
                //
                // ---------------------------------

                const subjectParts =
                    slot.subject
                        .split("/")
                        .map(s => s.trim())
                        .filter(Boolean);

                // ---------------------------------
                // Normal single subject
                // ---------------------------------

                if (subjectParts.length === 1) {

                    teachers.forEach(teacher => {

                        addTeacherLesson(
                            teacherTimetable,
                            teacher,
                            day,
                            stream,
                            slot.subject,
                            slot.period
                        );

                    });

                    return;
                }

                // ---------------------------------
                // Grouped subject
                // ---------------------------------

                subjectParts.forEach(subjectPart => {

                    const subjectTeachers =
                        getTeachers(
                            stream,
                            subjectPart
                        );

                    subjectTeachers.forEach(teacher => {

                        addTeacherLesson(
                            teacherTimetable,
                            teacher,
                            day,
                            stream,
                            subjectPart,
                            slot.period
                        );

                    });

                });

            });

        });

    });

    // -----------------------------------------
    // Sort teacher periods
    // -----------------------------------------

    Object.keys(teacherTimetable).forEach(
        teacher => {

            Object.keys(
                teacherTimetable[teacher]
            ).forEach(day => {

                teacherTimetable[teacher][day].sort(
                    (a, b) =>
                        a.period - b.period
                );

            });

        }
    );

    return teacherTimetable;
}


// =========================================
// ADD LESSON TO TEACHER
// =========================================

function addTeacherLesson(
    teacherTimetable,
    teacher,
    day,
    stream,
    subject,
    period
) {

    if (!teacher)
        return;

    // Create teacher
    if (!teacherTimetable[teacher]) {

        teacherTimetable[teacher] = {};

    }

    // Create day
    if (!teacherTimetable[teacher][day]) {

        teacherTimetable[teacher][day] = [];

    }

    // -----------------------------------------
    // Prevent duplicate entry
    // -----------------------------------------

    const exists =
        teacherTimetable[teacher][day].some(
            lesson =>
                lesson.period === period &&
                lesson.stream === stream &&
                lesson.subject === subject
        );

    if (exists)
        return;

    // -----------------------------------------
    // Add lesson
    // -----------------------------------------

    teacherTimetable[teacher][day].push({

        period,

        stream,

        subject

    });

}