import { canPlaceSubject } from "./placeSubject";

export function findNextSubject(

    subjectPool,
    dayLessons,
    day,
    teacherSchedule

) {

    let bestSubject = null;

    for (const candidate of subjectPool) {

        // Finished allocating this subject
        if (candidate.remaining <= 0)
            continue;

        // Prevent too many lessons of the same subject in one day
        if (!canPlaceSubject(dayLessons, candidate.subject))
            continue;

        // Prevent repeating the same subject every day
        if (candidate.lastDay === day)
            continue;

        bestSubject = candidate;
        break;

    }

    if (!bestSubject)
        return null;

    // Reduce remaining lessons instead of removing the subject
    bestSubject.remaining--;

    // Remember the day it was used
    bestSubject.lastDay = day;

    return {

        subject: bestSubject.subject,

        teacher: bestSubject.teacher

    };

}