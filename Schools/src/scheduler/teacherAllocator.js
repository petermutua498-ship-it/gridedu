export function getTeacherForSubject(
    stream,
    subjectGroup,
    teacherSubjects
) {

    const subjects = subjectGroup
        .split("/")
        .map(s => s.trim());

    const teachers = [];

    subjects.forEach(subject => {

        const assignment = teacherSubjects.find(
            t =>
                t.subject === subject &&
                t.streams.includes(stream)
        );

        if (assignment) {
            teachers.push(assignment.teacher);
        } else {
            teachers.push("TBA");
        }

    });

    return {
        subject: subjectGroup,
        teacher: teachers.join("/")
    };

}