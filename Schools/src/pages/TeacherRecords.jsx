export default function TeacherRecords({

    teacherNames,
    teacherSubjects,
    deleteAssignment

}) {

    return (

        <div className="bg-white rounded-2xl shadow-xl p-6">

            <h2 className="text-3xl font-bold mb-6 text-orange-700">
                Teacher Records
            </h2>

           {teacherNames.map((teacher,index) => {

    const records = teacherSubjects.filter(
        r => r.teacher === teacher
    );

    return (

        <div
            key={`${teacher}-${index}`}
            className="mb-6 border rounded-xl p-4"
        >

            <h3 className="font-bold text-xl mb-3">
                {teacher}
            </h3>

            {records.length === 0 ? (

                <p className="text-gray-500">
                    No assignments.
                </p>

            ) : (

                records.map((r) => (

                    <div
                        key={r.recordId}
                        className="grid grid-cols-5 gap-3 border-b py-2"
                    >

                        <div>{r.subject}</div>

                        <div>
                            {r.streams.join(" / ")}
                        </div>

                        <div>{r.lessons}</div>

                        <div>{r.doubles}</div>

                        <button
                            onClick={() => deleteAssignment(r.recordId)}
                            className="bg-red-600 text-white rounded px-2"
                        >
                            X
                        </button>

                    </div>

                ))

            )}

        </div>

    );

})}

        </div>

    );
}   
