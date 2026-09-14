// ========================================
// GRIDEDU LESSON BALANCER
// ========================================

export function spreadLessons(timetable) {

    Object.keys(timetable).forEach(stream => {

        Object.keys(timetable[stream]).forEach(day => {

            const periods = timetable[stream][day];

            const counter = {};

            periods.forEach(slot => {

                if (!slot.subject) return;

                if (!counter[slot.subject]) {

                    counter[slot.subject] = [];

                }

                counter[slot.subject].push(slot);

            });

            Object.keys(counter).forEach(subject => {

                const lessons = counter[subject];

                // More than 2 lessons/day
                if (lessons.length > 2) {

                    console.warn(
                        `${subject} appears ${lessons.length} times on ${day}`
                    );

                }

            });

        });

    });

    return timetable;

}