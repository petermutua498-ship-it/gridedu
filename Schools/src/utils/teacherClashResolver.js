import { findBestSlot } from "./findBestSlot";

export function resolveTeacherClashes(

    timetable,
    teacherSchedule,
    periods,
    days

) {

    Object.keys(teacherSchedule).forEach(teacher => {

        days.forEach(day => {

            if (!teacherSchedule[teacher][day])
                return;

            const occupied = teacherSchedule[teacher][day];

            Object.keys(occupied).forEach(period => {

                const lessons = occupied[period];

                // If only one lesson exists, no clash
                if (!Array.isArray(lessons))
                    return;

                // Keep the first lesson
                const keep = lessons.shift();

                teacherSchedule[teacher][day][period] = keep;

                // Move the others
                lessons.forEach(extraLesson => {

                    const slot = findBestSlot(

                        timetable,
                        teacherSchedule,
                        teacher,
                        extraLesson.subject,
                        periods,
                        days

                    );

                    if (!slot)
                        return;

                    timetable[slot.day][slot.period] = {

                        subject: extraLesson.subject,

                        teacher

                    };

                    if (!teacherSchedule[teacher][slot.day])
                        teacherSchedule[teacher][slot.day] = {};

                    teacherSchedule[teacher][slot.day][slot.period] = extraLesson;

                });

            });

        });

    });

    return timetable;

}