// src/pages/Periods.jsx

export default function Periods({

    periods,
    newPeriod,
    setNewPeriod,
    addPeriod,
    setPeriods

}) {

    return (

        <div className="bg-white rounded-2xl shadow-xl p-6">

            <h2 className="text-3xl font-bold mb-6 text-orange-700">
                Manage Periods
            </h2>

            <div className="flex gap-3 mb-6">

                <input
                    value={newPeriod}
                    onChange={(e)=>setNewPeriod(e.target.value)}
                    placeholder="8:00-9:00 AM"
                    className="border rounded-lg p-3 flex-1"
                />

                <button
                    onClick={addPeriod}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 rounded-lg"
                >
                    Add
                </button>

            </div>

            <div className="space-y-3">

                {periods.map((period,index)=>(

                    <div
                        key={index}
                        className="flex justify-between items-center border rounded-lg p-3"
                    >

                        <span>{period}</span>

                        <button
                            onClick={()=>
                                setPeriods(
                                    periods.filter(
                                        (_,i)=>i!==index
                                    )
                                )
                            }
                            className="bg-red-600 text-white px-3 py-1 rounded"
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

}