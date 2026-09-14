import { findBestSlot } from "./findBestSlot";
import { getTeacherForSubject } from "./teacherAllocator";

export function placeCompulsorySubjects(

    timetable,
    subjectPool,
    teacherSubjects,
    teacherSchedule,
    stream,
    periods,
    days

) {

    const compulsory = subjectPool.filter(

        subject => subject.compulsory === true

    );

    compulsory.forEach(subject => {

        while (subject.remaining > 0) {

            const lesson = getTeacherForSubject(

                stream,
                subject.subject,
                teacherSubjects,
                teacherSchedule,
                null,
                null

            );

            if (!lesson)
                break;

            const slot = findBestSlot(

                timetable,
                teacherSchedule,
                lesson.teacher,
                subject.subject,
                periods,
                days

            );

            if (!slot)
                break;

            timetable[slot.day][slot.period] = lesson;

            if (!teacherSchedule[lesson.teacher])
                teacherSchedule[lesson.teacher] = {};

            if (!teacherSchedule[lesson.teacher][slot.day])
                teacherSchedule[lesson.teacher][slot.day] = {};

            teacherSchedule[lesson.teacher][slot.day][slot.period] = stream;

            subject.remaining--;

        }

    });

    return timetable;

}