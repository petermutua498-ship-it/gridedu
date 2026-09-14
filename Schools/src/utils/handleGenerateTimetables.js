import { generateTimetable } from "./generateTimetable";

export function handleGenerateTimetables(

    streams,
    teacherSubjects,
    classSubjectLoad,
    periods,
    days,
    blockedPeriods,
    scheduledActivities

) {

    const generatedTables = {};

    // Stores teacher allocations across ALL streams
    const teacherSchedule = {};

    streams.forEach(stream => {

        generatedTables[stream] = generateTimetable(

            stream,
            teacherSubjects,
            classSubjectLoad,
            periods,
            days,
            blockedPeriods,
            scheduledActivities,
            teacherSchedule

        );

    });

    return generatedTables;

}