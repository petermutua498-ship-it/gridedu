// ========================================
// GRIDEDU AUTOMATIC CLASH RESOLVER
// ========================================

export function resolveClashes(timetable) {

    const teacherSchedule = {};

    // ------------------------------------
    // FIRST PASS — find clashes
    // ------------------------------------

    Object.keys(timetable).forEach(stream => {

        Object.keys(timetable[stream]).forEach(day => {

            timetable[stream][day].forEach(slot => {

                if (!slot.teacher || !slot.subject)
                    return;

                const teacher = slot.teacher;

                if (!teacherSchedule[teacher]) {
                    teacherSchedule[teacher] = {};
                }

                if (!teacherSchedule[teacher][day]) {
                    teacherSchedule[teacher][day] = {};
                }

                const period = slot.period;

                if (
                    teacherSchedule[teacher][day][period]
                ) {

                    slot.clash = true;

                } else {

                    teacherSchedule[teacher][day][period] =
                        stream;

                }

            });

        });

    });

    // ------------------------------------
    // SECOND PASS — move clashes
    // ------------------------------------

    Object.keys(timetable).forEach(stream => {

        Object.keys(timetable[stream]).forEach(day => {

            const periods = timetable[stream][day];

            periods.forEach(slot => {

                if (!slot.clash)
                    return;

                const teacher = slot.teacher;

                let moved = false;

                // Search all days
                Object.keys(timetable[stream]).forEach(
                    newDay => {

                        if (moved)
                            return;

                        const newPeriods =
                            timetable[stream][newDay];

                        newPeriods.forEach(
                            newSlot => {

                                if (moved)
                                    return;

                                // Must be empty
                                if (
                                    newSlot.subject ||
                                    newSlot.teacher
                                ) {
                                    return;
                                }

                                // Must not be locked
                                if (newSlot.locked)
                                    return;

                                // Check teacher availability
                                const busy =
                                    teacherSchedule[
                                        teacher
                                    ]?.[newDay]?.[
                                        newSlot.period
                                    ];

                                if (busy)
                                    return;

                                // Move lesson
                                newSlot.subject =
                                    slot.subject;

                                newSlot.teacher =
                                    slot.teacher;

                                newSlot.clash = false;

                                // Clear original
                                slot.subject = null;
                                slot.teacher = null;
                                slot.clash = false;

                                if (
                                    !teacherSchedule[
                                        teacher
                                    ]
                                ) {
                                    teacherSchedule[
                                        teacher
                                    ] = {};
                                }

                                if (
                                    !teacherSchedule[
                                        teacher
                                    ][newDay]
                                ) {
                                    teacherSchedule[
                                        teacher
                                    ][newDay
                                    ] = {};
                                }

                                teacherSchedule[
                                    teacher
                                ][newDay][
                                    newSlot.period
                                ] = stream;

                                moved = true;

                            }
                        );

                    }
                );

                if (!moved) {

                    console.warn(
                        `Unable to resolve clash:
${teacher}
${day}
Period ${slot.period}`
                    );

                }

            });

        });

    });

    return timetable;

}