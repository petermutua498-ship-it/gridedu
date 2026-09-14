export default function Statistics({

    teacherNames,
    teacherSubjects,
    streams,
    subjects

}) {

    return (

        <div className="bg-white rounded-2xl shadow-xl p-6">

            <h2 className="text-3xl font-bold mb-8 text-yellow-700">
                Statistics
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                <div className="bg-blue-100 rounded-xl p-5">

                    <h3 className="font-bold text-lg">
                        Teachers
                    </h3>

                    <p className="text-4xl font-bold">
                        {teacherNames.length}
                    </p>

                </div>

                <div className="bg-green-100 rounded-xl p-5">

                    <h3 className="font-bold text-lg">
                        Streams
                    </h3>

                    <p className="text-4xl font-bold">
                        {streams.length}
                    </p>

                </div>

                <div className="bg-purple-100 rounded-xl p-5">

                    <h3 className="font-bold text-lg">
                        Subjects
                    </h3>

                    <p className="text-4xl font-bold">
                        {subjects.length}
                    </p>

                </div>

                <div className="bg-red-100 rounded-xl p-5">

                    <h3 className="font-bold text-lg">
                        Assignments
                    </h3>

                    <p className="text-4xl font-bold">
                        {teacherSubjects.length}
                    </p>

                </div>

            </div>

        </div>

    );

}