export default function Subjects({

    subjects,
    newSubject,
    setNewSubject,
    addSubject,
    deleteSubject

}) {

    return (

        <div className="bg-white rounded-lg shadow p-6">

            <h2 className="text-2xl font-bold mb-5">
                Manage Subjects
            </h2>

            <div className="flex gap-3 mb-6">

                <input
                    type="text"
                    value={newSubject}
                    onChange={(e)=>setNewSubject(e.target.value)}
                    placeholder="Enter Subject"
                    className="border rounded p-2 flex-1"
                />

                <button
                    onClick={addSubject}
                    className="bg-pink-600 text-white px-5 rounded"
                >
                    Add Subject
                </button>

            </div>

            <div className="space-y-3">

                {subjects.length===0 ? (

                    <div className="text-gray-500 text-center py-6">
                        No subjects added.
                    </div>

                ) : (

                    subjects.map((subject,index)=>(

                        <div
                            key={index}
                            className="flex justify-between items-center border rounded p-3"
                        >

                            <span>{subject.name}</span>

                            <button
                                onClick={()=>deleteSubject(index)}
                                className="bg-red-500 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}