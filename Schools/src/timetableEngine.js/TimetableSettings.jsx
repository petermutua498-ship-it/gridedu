import { useState, useEffect } from "react";

export default function TimetableSettings() {

    const [rows, setRows] = useState(() => {
        const saved = localStorage.getItem("dailyTimetable");

        return saved
            ? JSON.parse(saved)
            : [
                {id:1,type:"Parade",start:"07:20",end:"07:40"},
                {id:2,type:"Lesson",start:"07:40",end:"08:20"},
                {id:3,type:"Lesson",start:"08:20",end:"09:00"},
                {id:4,type:"Lesson",start:"09:00",end:"09:40"},
                {id:5,type:"Break",start:"09:40",end:"10:00"},
            ];
    });

    useEffect(() => {
        localStorage.setItem(
            "dailyTimetable",
            JSON.stringify(rows)
        );
    }, [rows]);

    function addRow(){

        setRows([
            ...rows,
            {
                id:Date.now(),
                type:"Lesson",
                start:"",
                end:""
            }
        ]);

    }

    function updateRow(id,key,value){

        setRows(
            rows.map(r =>
                r.id===id
                ? {...r,[key]:value}
                : r
            )
        );

    }

    function deleteRow(id){

        setRows(
            rows.filter(r=>r.id!==id)
        );

    }

    return(

        <div className="bg-white p-6 rounded shadow">

            <h2 className="text-2xl font-bold mb-4">
                Daily Timetable Setup
            </h2>

            <table className="w-full border">

                <thead>

                    <tr>

                        <th className="border p-2">Activity</th>

                        <th className="border p-2">Start</th>

                        <th className="border p-2">End</th>

                        <th className="border p-2">Delete</th>

                    </tr>

                </thead>

                <tbody>

                    {rows.map(row=>(

                        <tr key={row.id}>

                            <td className="border p-2">

                                <select
                                    value={row.type}
                                    onChange={e=>
                                        updateRow(
                                            row.id,
                                            "type",
                                            e.target.value
                                        )
                                    }
                                >

                                    <option>Lesson</option>
                                    <option>Break</option>
                                    <option>Lunch</option>
                                    <option>Parade</option>
                                    <option>Games</option>
                                    <option>Assembly</option>
                                    <option>Study</option>
                                    <option>Library</option>

                                </select>

                            </td>

                            <td className="border p-2">

                                <input
                                    type="time"
                                    value={row.start}
                                    onChange={e=>
                                        updateRow(
                                            row.id,
                                            "start",
                                            e.target.value
                                        )
                                    }
                                />

                            </td>

                            <td className="border p-2">

                                <input
                                    type="time"
                                    value={row.end}
                                    onChange={e=>
                                        updateRow(
                                            row.id,
                                            "end",
                                            e.target.value
                                        )
                                    }
                                />

                            </td>

                            <td className="border p-2 text-center">

                                <button
                                    onClick={()=>deleteRow(row.id)}
                                    className="bg-red-600 text-white px-2 rounded"
                                >
                                    X
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <button
                onClick={addRow}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
                + Add Activity
            </button>

        </div>

    );

}