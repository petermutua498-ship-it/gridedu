export function findBestSlot(

    timetable,
    teacherSchedule,
    lesson,
    periods,
    days

) {

    let best = null;

    let bestScore = -999999;

    days.forEach(day => {

        let lessonsToday = 0;

        timetable[day].forEach(slot => {

            if (
                slot &&
                slot.subject === lesson.display
            ) {
                lessonsToday++;
            }

        });

        periods.forEach((period, p) => {

            // Slot already occupied
            if (timetable[day][p]) return;

            // Teacher already teaching
            if (
                teacherSchedule[lesson.teacher]?.[day]?.includes(p)
            ) {
                return;
            }

            let score = 100;

            // Prefer morning lessons
            score -= p;

            // Avoid many lessons in one day
            score -= lessonsToday * 20;

            // Avoid consecutive lesson before
            if (
                p > 0 &&
                timetable[day][p - 1] &&
                timetable[day][p - 1].subject === lesson.display
            ) {
                score -= 30;
            }

            // Avoid consecutive lesson after
            if (
                p < periods.length - 1 &&
                timetable[day][p + 1] &&
                timetable[day][p + 1].subject === lesson.display
            ) {
                score -= 30;
            }

            if (score > bestScore) {

                bestScore = score;

                best = {
                    day,
                    period: p
                };

            }

        });

    });

    return best;

}