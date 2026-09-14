export default function Teachers({

    teacherNames,
    setTeacherNames,

    newTeacher,
    setNewTeacher

}) {

    function addTeacher() {

    if (!newTeacher.trim()) return;

    const exists = teacherNames.some(
        teacher =>
            teacher.name.toLowerCase() ===
            newTeacher.trim().toLowerCase()
    );

    if (exists) {
        alert("Teacher already exists.");
        return;
    }

    const updated = [

        ...teacherNames,

        {
            id: Date.now(),
            name: newTeacher.trim()
        }

    ];

    setTeacherNames(updated);

    localStorage.setItem(
        "teacherNames",
        JSON.stringify(updated)
    );

    setNewTeacher("");

}

    function deleteTeacher(id) {

    const updated = teacherNames.filter(

        teacher => teacher.id !== id

    );

    setTeacherNames(updated);

    localStorage.setItem(

        "teacherNames",

        JSON.stringify(updated)

    );

}

    return (

        <div className="bg-white p-6 rounded shadow">


            <h2 className="text-2xl font-bold mb-5">

                Teachers

            </h2>

            <div className="flex gap-3 mb-5">

                <input

                    value={newTeacher}

                    onChange={e=>setNewTeacher(e.target.value)}

                    placeholder="Teacher Name"

                    className="border p-2 rounded flex-1"

                />

                <button

                    onClick={addTeacher}

                    className="bg-blue-600 text-white px-4 rounded"

                >

                    Add

                </button>

            </div>

           {teacherNames.map((teacher) => (

                <div
    key={teacher.id}
    className="flex justify-between items-center border rounded p-3 mb-2"
>

    <span>
        {teacher.name}
    </span>

    <button
        onClick={() => deleteTeacher(teacher.id)}
        className="bg-red-600 text-white px-2 rounded"
    >
        ✕
    </button>

</div>

            ))}

        </div>

    );

}