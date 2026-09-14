export function placeActivities(

    timetable,
    scheduledActivities,
    periods,
    days

) {

    scheduledActivities.forEach(activity => {

        const {

            day,
            period,
            name

        } = activity;

        if (
            timetable[day] &&
            timetable[day][period] === undefined
        ) {

            timetable[day][period] = {

                subject: name,

                teacher: "",

                activity: true

            };

        }

    });

    return timetable;

}