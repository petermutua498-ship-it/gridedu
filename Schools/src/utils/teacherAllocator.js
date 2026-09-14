export function getTeacherForSubject(

    stream,
    subjectGroup,
    teacherSubjects,
    teacherSchedule,
    day,
    period

) {

    const subjects = subjectGroup
        .split("/")
        .map(subject => subject.trim());

    const teachers = [];

    for (const subject of subjects) {

        const assignment = teacherSubjects.find(item =>

            item.subject === subject &&
            item.streams.includes(stream)

        );

        if (!assignment) {

            teachers.push("TBA");
            continue;

        }

        const teacher = assignment.teacher;

        // Create schedule if it doesn't exist
        if (!teacherSchedule[teacher]) {
            teacherSchedule[teacher] = {};
        }

        if (!teacherSchedule[teacher][day]) {
            teacherSchedule[teacher][day] = {};
        }

        // Teacher already busy?
        if (teacherSchedule[teacher][day][period]) {

            teachers.push("CLASH");

        } else {

            teacherSchedule[teacher][day][period] = stream;

            teachers.push(teacher);

        }

    }

    return {

        subject: subjectGroup,

        teacher: teachers.join("/")

    };

}