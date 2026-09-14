import { buildSubjectPool } from "./buildPool";

export function generatePool(stream, classSubjectLoad, teacherSubjects){

    return buildSubjectPool(
        stream,
        classSubjectLoad,
        teacherSubjects
    );

}