export function canPlaceSubject(

    dayLessons,
    subject,
    maxPerDay = 2

) {

    // First lesson of the day
    if (dayLessons.length === 0)
        return true;

    // Count occurrences today
    const occurrences = dayLessons.filter(

        lesson => lesson.subject === subject

    ).length;

    // Don't exceed the daily limit
    if (occurrences >= maxPerDay)
        return false;

    // Don't repeat immediately
    const previous = dayLessons[dayLessons.length - 1];

    if (previous.subject === subject)
        return false;

    // Prevent three lessons in a row
    if (dayLessons.length >= 2) {

        const last = dayLessons[dayLessons.length - 1];
        const secondLast = dayLessons[dayLessons.length - 2];

        if (
            last.subject === subject &&
            secondLast.subject === subject
        ) {
            return false;
        }

    }

    return true;

}