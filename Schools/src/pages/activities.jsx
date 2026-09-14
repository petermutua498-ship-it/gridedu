import { useState } from "react";

export default function Activities({

    periods,

    activities,
    setActivities

}) {

    const [activityName, setActivityName] = useState("");

    const [selectedPeriod, setSelectedPeriod] = useState("");

    const [selectedDays, setSelectedDays] = useState([]);

    const days = [

        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri"

    ];

    const toggleDay = (day) => {

        if (selectedDays.includes(day)) {

            setSelectedDays(

                selectedDays.filter(d => d !== day)

            );

        } else {

            setSelectedDays([

                ...selectedDays,

                day

            ]);

        }

    };

    const clearForm = () => {

        setActivityName("");

        setSelectedPeriod("");

        setSelectedDays([]);

    };

        // -----------------------------
    // SAVE
    // -----------------------------

    const saveActivity = () => {

        if (!activityName.trim()) {

            alert("Enter Activity Name");

            return;

        }

        if (!selectedPeriod) {

            alert("Select Period");

            return;

        }

        if (selectedDays.length === 0) {

            alert("Select at least one day");

            return;

        }

        setActivities(prev => [

            ...prev,

            {

                id: Date.now(),

                name: activityName.trim(),

                period: selectedPeriod,

                days: [...selectedDays]

            }

        ]);

        clearForm();

    };

    // -----------------------------
    // DELETE
    // -----------------------------

    const deleteActivity = (id) => {

        setActivities(

            prev => prev.filter(

                item => item.id !== id

            )

        );

    };

    // -----------------------------
    // EDIT
    // -----------------------------

    const editActivity = (item) => {

        setActivityName(item.name);

        setSelectedPeriod(item.period);

        setSelectedDays(item.days || []);

        deleteActivity(item.id);

    };

        return (

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">

            <h2 className="text-3xl font-bold text-blue-700 mb-8">
                Activities
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

                {/* Activity Name */}

                <div>

                    <label className="font-semibold">
                        Activity Name
                    </label>

                    <input
                        className="w-full border rounded-lg p-3 mt-2"
                        placeholder="Example: Break"
                        value={activityName}
                        onChange={(e)=>setActivityName(e.target.value)}
                    />

                </div>

                {/* Period */}

                <div>

                    <label className="font-semibold">
                        Period
                    </label>

                    <select
                        className="w-full border rounded-lg p-3 mt-2"
                        value={selectedPeriod}
                        onChange={(e)=>setSelectedPeriod(e.target.value)}
                    >

                        <option value="">
                            Select Period
                        </option>

                        {periods.map(period=>(

                            <option
                                key={period}
                                value={period}
                            >

                                {period}

                            </option>

                        ))}

                    </select>

                </div>

            </div>

            {/* Days */}

            <div className="mt-8">

                <h3 className="text-xl font-bold text-blue-700 mb-3">
                    Days
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">

                    {days.map(day=>(

                        <label
                            key={day}
                            className="border rounded-lg p-3 flex items-center gap-2"
                        >

                            <input
                                type="checkbox"
                                checked={selectedDays.includes(day)}
                                onChange={()=>toggleDay(day)}
                            />

                            {day}

                        </label>

                    ))}

                </div>

            </div>

            {/* Save */}

            <div className="flex justify-end mt-8">

                <button
                    type="button"
                    onClick={saveActivity}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
                >

                    💾 Save Activity

                </button>

            </div>

            {/* Table */}

            <table className="w-full mt-10 border-collapse">

                <thead>

                    <tr className="bg-blue-700 text-white">

                        <th className="p-3">Activity</th>
                        <th className="p-3">Period</th>
                        <th className="p-3">Days</th>
                        <th className="p-3">Action</th>

                    </tr>

                </thead>

                <tbody>

                    {activities.map(item=>(

                        <tr
                            key={item.id}
                            className="border-b hover:bg-gray-50"
                        >

                            <td className="p-3">
                                {item.name}
                            </td>

                            <td className="p-3">
                                {item.period}
                            </td>

                            <td className="p-3">
                                {(item.days || []).join(", ")}
                            </td>

                            <td className="p-3 flex gap-2">

                                <button
                                    type="button"
                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                                    onClick={()=>editActivity(item)}
                                >
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                    onClick={()=>deleteActivity(item.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}