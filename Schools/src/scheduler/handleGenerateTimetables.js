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

    streams.forEach(stream => {

        generatedTables[stream] =
            generateTimetable(
                stream,
                teacherSubjects,
                classSubjectLoad,
                periods,
                days,
                blockedPeriods,
                scheduledActivities
            );

    });

    return generatedTables;
}