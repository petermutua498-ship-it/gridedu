{section === "settings" && (

<div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-8 mt-8">

    <h2 className="text-4xl font-bold text-center text-blue-800 mb-10">
        🏫 School Setup
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

        {/* School Information */}

        <button
            onClick={()=>{
                setSection("");
                setPage("schoolSettings");
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-8 shadow-lg transition"
        >
            <div className="text-5xl mb-4">🏫</div>

            <h3 className="text-2xl font-bold">
                School Information
            </h3>

            <p className="text-blue-100 mt-2">
                School name, logo, term and academic year.
            </p>
        </button>


        {/* Class Setup */}

        <button
            onClick={()=>{
                setSection("");
                setPage("classSetup");
            }}
            className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-8 shadow-lg transition"
        >
            <div className="text-5xl mb-4">🏫</div>

            <h3 className="text-2xl font-bold">
                Class Setup
            </h3>

            <p className="text-green-100 mt-2">
                Lessons per day for every class.
            </p>
        </button>


        {/* Activities */}

        <button
            onClick={()=>{
                setSection("");
                setPage("activities");
            }}
            className="bg-orange-600 hover:bg-orange-700 text-white rounded-2xl p-8 shadow-lg transition"
        >
            <div className="text-5xl mb-4">🎯</div>

            <h3 className="text-2xl font-bold">
                School Activities
            </h3>

            <p className="text-orange-100 mt-2">
                Breaks, games, assemblies and other activities.
            </p>
        </button>


        {/* Preview */}

        <button
            onClick={()=>{
                setSection("");
                setPage("preview");
            }}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl p-8 shadow-lg transition"
        >
            <div className="text-5xl mb-4">👁️</div>

            <h3 className="text-2xl font-bold">
                Preview
            </h3>

            <p className="text-purple-100 mt-2">
                Preview your saved school details.
            </p>
        </button>

    </div>

    <div className="mt-10 text-center">

        <button
            onClick={()=>{
                setSection("");
                setPage("dashboard");
            }}
            className="bg-gray-700 hover:bg-gray-800 text-white px-8 py-3 rounded-xl"
        >
            ← Dashboard
        </button>

    </div>

</div>

)}