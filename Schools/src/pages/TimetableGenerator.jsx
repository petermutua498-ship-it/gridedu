export default function TimetableGenerator({

    generateAllTimetables

}){

    return(

        <div className="bg-white rounded shadow p-6">

            <h2 className="text-2xl font-bold mb-6">

                Generate Timetable

            </h2>

            <p className="text-gray-600 mb-6">

                Click the button below to generate all school timetables.

            </p>

            <button

                onClick={generateAllTimetables}

                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded"

            >

                Generate Timetables

            </button>

        </div>

    );

}