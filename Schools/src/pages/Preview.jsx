export default function Preview({

    schoolLogo,
    schoolName,
    currentTerm,
    currentYear,
    

}) {

    return (

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-2xl">

            <h2 className="text-4xl font-bold text-center mb-8 text-purple-700">
                Preview
            </h2>

            <div className="bg-slate-100 p-8 rounded-3xl">

                {schoolLogo && (
                    <img
                        src={schoolLogo}
                        alt="School Logo"
                        className="w-28 h-28 mx-auto object-contain mb-6"
                    />
                )}

                <h3 className="text-2xl font-bold text-center">
                    {schoolName}
                </h3>

                <p className="text-center mt-3">
                    <strong>Term:</strong> {currentTerm}
                </p>

                <p className="text-center">
                    <strong>Academic Year:</strong> {currentYear}
                </p>

            </div>

        </div>

    );

}
