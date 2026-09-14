export function fillRemainingLessons(
    timetable,
    periods,
    days
) {

    days.forEach(day => {

        for (let p = 0; p < periods.length; p++) {

            if (!timetable[day][p]) {

                timetable[day][p] = {

                    subject: "",

                    teacher: ""

                };

            }

        }

    });

    return timetable;

}