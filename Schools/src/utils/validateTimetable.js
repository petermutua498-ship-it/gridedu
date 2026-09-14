export function validateTimetable(

    timetable,
    teacherSchedule,
    classSubjectLoad,
    stream

) {

    const errors = [];

    // Check for empty periods
    Object.entries(timetable).forEach(([day, lessons]) => {

        lessons.forEach((lesson, period) => {

            if (!lesson.subject || lesson.subject === "") {

                errors.push({

                    type: "EMPTY_PERIOD",

                    day,

                    period

                });

            }

        });

    });

    // Check teacher clashes
    Object.keys(teacherSchedule).forEach(teacher => {

        Object.keys(teacherSchedule[teacher]).forEach(day => {

            const used = {};

            Object.keys(teacherSchedule[teacher][day]).forEach(period => {

                if (used[period]) {

                    errors.push({

                        type: "TEACHER_CLASH",

                        teacher,

                        day,

                        period

                    });

                }

                used[period] = true;

            });

        });

    });

    // Count allocated lessons
    const allocated = {};

    Object.values(timetable).forEach(dayLessons => {

        dayLessons.forEach(lesson => {

            if (

                lesson.subject &&
                lesson.subject !== "FREE" &&
                lesson.subject !== "BLOCKED"

            ) {

                allocated[lesson.subject] =
                    (allocated[lesson.subject] || 0) + 1;

            }

        });

    });

    // Check lesson totals
    (classSubjectLoad[stream] || []).forEach(subject => {

        if (!allocated[subject]) {

            errors.push({

                type: "MISSING_SUBJECT",

                subject

            });

        }

    });

    return errors;

}