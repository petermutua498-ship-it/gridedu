

export function validateData({
    streams = [],
    subjects = [],
    subjectChoices = [],
    teacherSubjects = [],
    activities = []
}) {

    const errors = [];
    const warnings = [];

    // ============================
    // Streams
    // ============================

    streams.forEach(stream => {

        const found = subjectChoices.find(choice =>
            `${choice.grade} ${choice.stream}` === stream.name
        );

        if (!found) {
            errors.push(
                `${stream.name} has no Subject Choice configuration.`
            );
        }

    });

    // ============================
    // Subject Choices
    // ============================

    subjectChoices.forEach(choice => {

        const className =
            `${choice.grade} ${choice.stream}`;

        if (
            !choice.compulsory ||
            choice.compulsory.length === 0
        ) {

            errors.push(
                `${className} has no compulsory subjects.`
            );

        }

        const allSubjects = [

            ...(choice.compulsory || []),

            ...(choice.optional || [])

        ];

        allSubjects.forEach(subject => {

            const assigned =
                teacherSubjects.find(item =>

                    item.className === className &&
                    item.subject === subject

                );

            if (!assigned) {

                errors.push(
                    `${subject} in ${className} has no assigned teacher.`
                );

            }

        });

    });

    // ============================
    // Duplicate Assignments
    // ============================

    const seen = new Set();

    teacherSubjects.forEach(item => {

        const key =
            `${item.teacher}-${item.className}-${item.subject}`;

        if (seen.has(key)) {

            warnings.push(

                `Duplicate assignment: ${key}`

            );

        }

        seen.add(key);

    });

    // ============================
    // Activities
    // ============================

    activities.forEach(activity => {

        if (!activity.day) {

            errors.push(

                `${activity.name} has no day.`

            );

        }

        if (!activity.period) {

            errors.push(

                `${activity.name} has no period.`

            );

        }

    });

    // ============================
    // Result
    // ============================

    return {

        valid: errors.length === 0,

        errors,

        warnings

    };

}