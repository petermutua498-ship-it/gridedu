export function isGroupedSubject(subject) {

    return subject.includes("/");

}

export function splitGroupedSubject(subject) {

    return subject
        .split("/")
        .map(item => item.trim());

}

export function formatGroupedSubject(subjects) {

    return subjects.join("/");

}