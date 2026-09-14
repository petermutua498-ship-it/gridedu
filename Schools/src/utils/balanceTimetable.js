export function balanceTimetable(timetable) {

    Object.keys(timetable).forEach(day => {

        const lessons = timetable[day];

        const counts = {};

        lessons.forEach(lesson => {

            if (
                lesson.subject &&
                lesson.subject !== "FREE" &&
                lesson.subject !== "BLOCKED"
            ) {

                counts[lesson.subject] =
                    (counts[lesson.subject] || 0) + 1;

            }

        });

        // Too many of one subject in one day
        Object.keys(counts).forEach(subject => {

            if (counts[subject] > 2) {

                let moved = 0;

                for (let i = 0; i < lessons.length; i++) {

                    if (
                        lessons[i].subject === subject &&
                        moved < counts[subject] - 2
                    ) {

                        lessons[i] = {

                            subject: "FREE",

                            teacher: ""

                        };

                        moved++;

                    }

                }

            }

        });

    });

    return timetable;

}