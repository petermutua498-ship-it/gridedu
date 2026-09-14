export function placeBlockedPeriods(

    timetable,
    stream,
    periods,
    days,
    blockedPeriods

) {

    days.forEach(day => {

        periods.forEach((period, index) => {

            const blocked = blockedPeriods.find(b =>

                b.period === period &&
                b.classes.includes(stream)

            );

            if (!blocked) return;

            timetable[day][index] = {

                subject: blocked.activity,

                teacher: "",

                blocked: true

            };

        });

    });

}