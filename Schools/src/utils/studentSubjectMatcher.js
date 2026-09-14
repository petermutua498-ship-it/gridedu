export function studentTakesSubject(

    groupedSubject,
    selectedSubjects

) {

    const options = groupedSubject
        .split("/")
        .map(item => item.trim());

    return options.some(subject =>
        selectedSubjects.includes(subject)
    );

}