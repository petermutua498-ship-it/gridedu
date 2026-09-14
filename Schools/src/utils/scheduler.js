// =======================================
// GRIDEDU SCHEDULER
// Creates an empty timetable
// =======================================

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
];

export function initializeTimetable(data) {

    const {

        streams = [],

        activities = []

    } = data;

    const timetable = {};

    streams.forEach(stream => {

        const streamName = stream.name || stream;

        timetable[streamName] = {};

        DAYS.forEach(day => {

            timetable[streamName][day] = [];

            const lessons =
                stream.lessons || 10;

            for (let p = 1; p <= lessons; p++) {

                timetable[streamName][day].push({

                    period: p,

                    subject: null,

                    teacher: null,

                    locked: false

                });

            }

        });

    });

    // Lock activities

    activities.forEach(activity => {

        activity.streams.forEach(stream => {

            if (
                timetable[stream] &&
                timetable[stream][activity.day]
            ) {

                timetable[stream][activity.day][activity.period - 1] = {

                    period: activity.period,

                    subject: activity.name,

                    teacher: null,

                    locked: true,

                    type: "activity"

                };

            }

        });

    });

    return timetable;

}