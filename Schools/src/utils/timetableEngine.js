import { validateData } from "./validator";
import { initializeTimetable } from "./scheduler";
import { placeDoubleLessons } from "./doubleLessonEngine";
import { placeSingleLessons } from "./singleLessonEngine";
import { resolveClashes } from "./clashChecker";
import { spreadLessons } from "./spreadLessons";
import { buildTeacherTimetables } from "./teacherEngine";

export function generateTimetable(data) {

    const validation = validateData(data);

    if (!validation.valid) {
        console.warn(
            "Timetable validation errors:",
            validation.errors
        );
    }

    let timetable =
        initializeTimetable(data);

    timetable =
        placeDoubleLessons(
            timetable,
            data
        );

    timetable =
        placeSingleLessons(
            timetable,
            data
        );

    timetable =
        resolveClashes(
            timetable,
            data
        );

    timetable =
        spreadLessons(
            timetable,
            data
        );

    const teacherTimetable =
        buildTeacherTimetables(
            timetable,
            data.teacherSubjects || []
        );

    return {

        classTimetable:
            timetable,

        teacherTimetable

    };
}