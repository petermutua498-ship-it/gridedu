export function buildSubjectPool(
    stream,
    classSubjectLoad,
    teacherSubjects
) {

    const pool = [];

    const subjects = classSubjectLoad[stream] || [];

    subjects.forEach(group => {

        const subjectNames = group
            .split("/")
            .map(s => s.trim());

        let lessonCount = 1;
        let doubleLessons = 0;

        subjectNames.forEach(subject => {

            const assignment = teacherSubjects.find(
                t =>
                    t.subject === subject &&
                    t.streams.includes(stream)
            );

            if (assignment) {

                lessonCount = Math.max(
                    lessonCount,
                    Number(assignment.lessons || 1)
                );

                doubleLessons = Math.max(
                    doubleLessons,
                    Number(assignment.doubles || 0)
                );

            }

        });

        // Normal lessons
        for (let i = 0; i < lessonCount; i++) {

            pool.push({
                subject: group,
                double: false
            });

        }

        // Extra copies for doubles
        for (let i = 0; i < doubleLessons; i++) {

            pool.push({
                subject: group,
                double: true
            });

        }

    });

    // Shuffle randomly

    for (let i = pool.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [pool[i], pool[j]] = [pool[j], pool[i]];

    }

    return pool;

}