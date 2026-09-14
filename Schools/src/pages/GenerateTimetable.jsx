import { buildSubjectPool } from "./buildSubjectPool";
import { scheduleLessons } from "./scheduler";
import { balanceTimetable } from "./balanceTimetable";
import { resolveTeacherClashes } from "./teacherClashResolver";
import { validateTimetable } from "./validateTimetable";

export function generateTimetable(
    stream,
    teacherSubjects,
    classSubjectLoad,
    periods,
    days,
    blockedPeriods = [],
    scheduledActivities = [],
    teacherSchedule = {}
) {

    // Create empty timetable
    const timetable = {};

    days.forEach(day => {
        timetable[day] = Array(periods.length).fill(null);
    });

    // Build lesson pool
    const subjectPool = buildSubjectPool(
        stream,
        classSubjectLoad,
        teacherSubjects
    );

    // Fill timetable
    scheduleLessons(
        timetable,
        subjectPool,
        teacherSubjects,
        teacherSchedule,
        stream,
        periods,
        days
    );

    // Add blocked periods
    blockedPeriods.forEach(block => {
        if (timetable[block.day]) {
            timetable[block.day][block.period] = {
                subject: "BLOCKED",
                teacher: ""
            };
        }
    });

    // Add scheduled activities
    scheduledActivities.forEach(activity => {
        if (timetable[activity.day]) {
            timetable[activity.day][activity.period] = {
                subject: activity.name,
                teacher: ""
            };
        }
    });

    balanceTimetable(timetable);

    resolveTeacherClashes(
        timetable,
        teacherSchedule,
        periods,
        days
    );

    validateTimetable(
        timetable,
        teacherSchedule,
        classSubjectLoad,
        stream
    );

    return timetable;
}