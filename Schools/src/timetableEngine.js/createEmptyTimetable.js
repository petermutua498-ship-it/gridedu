import { DAYS } from "./constants";

export function createEmptyTimetable(periods) {

    const timetable = {};

    DAYS.forEach(day => {

        timetable[day] = periods.map(() => ({
            subject: "",
            teacher: ""
        }));

    });

    return timetable;
}