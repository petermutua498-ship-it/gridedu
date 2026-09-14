export function buildSubjectPool(stream, classSubjectLoad, teacherSubjects) {

    const load = classSubjectLoad[stream] || [];

    const pool = [];


    load.forEach(subject => {

        const parts = subject.split("/").map(s => s.trim());

        let maxLessons = 0;

        parts.forEach(part => {

            const teacher = teacherSubjects.find(t =>
                t.subject === part &&
                t.streams.includes(stream)
            );

            if (teacher) {

                maxLessons = Math.max(
                    maxLessons,
                    Number(teacher.lessons) || 0
                );

            }

        });

        for (let i = 0; i < maxLessons; i++) {

            pool.push(subject);

        }

    });

    return pool;
}