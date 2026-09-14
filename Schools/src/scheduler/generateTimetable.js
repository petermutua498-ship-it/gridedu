import { buildSubjectPool } from "./subjectPool";
import { getTeacherForSubject } from "./teacherAllocator";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export function generateTimetable(
    stream,
    teacherSubjects,
    classSubjectLoad,
    periods
) {

    const timetable = {};

    days.forEach(day => {
        timetable[day] = [];
    });

    
    // Correct argument order
    const subjectPool = buildSubjectPool(
        stream,
        classSubjectLoad,
        teacherSubjects
    );

    if (subjectPool.length === 0) {
        return timetable;
    }

    

    let index = 0;

    scheduleLessons(

    timetable,
    subjectPool,
    teacherSubjects,
    teacherSchedule,
    stream,
    periods,
    days

);

    return timetable;
}