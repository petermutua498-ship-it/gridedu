export function placeActivities(
  timetable,
  stream,
  periods,
  days,
  scheduledActivities = []
) {
  days.forEach((day) => {
    if (!timetable[day]) {
      timetable[day] = new Array(periods.length).fill(null);
    }

    periods.forEach((period, index) => {
      // Find matching activity by day and period index/name/id
      const activity = scheduledActivities.find((a) => {
        const matchesDay = a.day === day;
        const matchesPeriod =
          a.period === period ||
          a.period === period?.name ||
          a.period === period?.id ||
          a.periodIndex === index;
        const matchesStream = !a.streams || a.streams.length === 0 || a.streams.includes(stream);

        return matchesDay && matchesPeriod && matchesStream;
      });

      if (activity) {
        timetable[day][index] = {
          subject: activity.name || activity.subject || "Activity",
          teacher: "",
          activity: true,
          isLocked: true
        };
      }
    });
  });
}