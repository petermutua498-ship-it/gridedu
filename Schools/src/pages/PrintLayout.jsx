export default function PrintLayout({

    title,
    schoolName,
    currentTerm,
    currentYear,
    children

}) {

    return (

        <div className="bg-white p-8 print:p-2">

            {/* Header */}

            <div className="text-center mb-6">

                <h1 className="text-3xl font-bold">

                    {schoolName}

                </h1>

                <h2 className="text-xl font-semibold">

                    {title}

                </h2>

                <p>

                    {currentTerm} | {currentYear}

                </p>

            </div>

            {/* Timetable */}

            {children}

            {/* Footer */}

            <div className="hidden print:block mt-16">

                <hr className="mb-3"/>

                <h2 className="text-center text-2xl font-bold tracking-widest">

                    CLASSFLOW

                </h2>

            </div>

        </div>

    );

}