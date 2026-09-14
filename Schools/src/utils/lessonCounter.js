export function buildLessonRequirements(

    stream,
    teacherSubjects,
    classSubjectLoad

) {

    const requirements = {};

    const selections = classSubjectLoad[stream] || [];

    // Convert grouped subjects into one flat array
    const flatSubjects = [];

    selections.forEach(item => {

        if (item.type === "group") {

            flatSubjects.push(...item.subjects);

        }

        if (item.type === "single") {

            flatSubjects.push(item.subject);

        }

    });

    teacherSubjects.forEach(item => {

        if (!item.streams.includes(stream))
            return;

        if (!flatSubjects.includes(item.subject))
            return;

        requirements[item.subject] = {

            subject: item.subject,

            lessons: Number(item.lessons),

            remaining: Number(item.lessons),

            dailyLimit: 2,

            teacher: item.teacher,

            compulsory: item.compulsory || false

        };

    });

    return Object.values(requirements);

}