import { useState } from "react";

export default function ClassSetup({

    grades,
    setGrades,

    streams,
    setStreams,

    periods,

    classSettings,
    setClassSettings,

    selectedGrade,
    setSelectedGrade,

    selectedStreams,
    setSelectedStreams,

    lessonsPerDay,
    setLessonsPerDay,

    freeLessonMode,
    setFreeLessonMode,

    reservedPeriods,
    setReservedPeriods

}) {

    const [newGrade, setNewGrade] = useState("");
    const [newStream, setNewStream] = useState("");

    // -----------------------------
    // ADD GRADE
    // -----------------------------

    const addGrade = () => {

        if (!newGrade.trim()) return;

        if (
            grades.some(
                g => (g.name || g) === newGrade.trim()
            )
        ) {
            alert("Grade already exists");
            return;
        }

        setGrades([
            ...grades,
            {
                id: Date.now(),
                name: newGrade.trim()
            }
        ]);

        setNewGrade("");

    };

    // -----------------------------
    // ADD STREAM
    // -----------------------------

    const addStream = () => {

        if (!selectedGrade) {

            alert("Select Grade first");

            return;

        }

        if (!newStream.trim()) return;

        const fullName =
            selectedGrade + " " + newStream.trim();

        if (
            streams.some(
                s => s.name === fullName
            )
        ) {

            alert("Stream already exists");

            return;

        }

        setStreams([

            ...streams,

            {

                id: Date.now(),

                name: fullName

            }

        ]);

        setNewStream("");

    };

    // -----------------------------
    // DELETE STREAM
    // -----------------------------

    const deleteStream = (id) => {

        setStreams(

            streams.filter(

                s => s.id !== id

            )

        );

    };

    // -----------------------------
    // TOGGLE STREAM
    // -----------------------------

    const toggleStream = (stream) => {

        if (

            selectedStreams.includes(stream)

        ) {

            setSelectedStreams(

                selectedStreams.filter(

                    s => s !== stream

                )

            );

        } else {

            setSelectedStreams([

                ...selectedStreams,

                stream

            ]);

        }

    };

        // -----------------------------
    // RESERVED PERIODS
    // -----------------------------

   const toggleReservedPeriod = (period) => {

    if (reservedPeriods.includes(period)) {

        setReservedPeriods(

            reservedPeriods.filter(p => p !== period)

        );

    } else {

        setReservedPeriods([

            ...reservedPeriods,

            period

        ]);

    }

};

    // -----------------------------
    // SAVE
    // -----------------------------

    const saveClassSetup = () => {

        if (!selectedGrade) {

            alert("Select a Grade/Form");

            return;

        }

        if (selectedStreams.length === 0) {

            alert("Select at least one stream");

            return;

        }

        const records = selectedStreams.map(stream => ({

    id: Date.now() + Math.random(),

    grade: selectedGrade,

    stream: stream,

    lessons: lessonsPerDay,

    freeMode: freeLessonMode,

    reserved: [...reservedPeriods]

}));

        setClassSettings(prev => [

            ...prev,

            ...records

        ]);

        setSelectedStreams([]);

        setReservedPeriods([]);

        setLessonsPerDay(10);

        setFreeLessonMode("None");

    };

    // -----------------------------
    // DELETE
    // -----------------------------

    

    // -----------------------------
    // EDIT
    // -----------------------------

    const editClassSetup = (item) => {

        setSelectedGrade(item.grade);

        setSelectedStreams([item.stream]);

        setLessonsPerDay(item.lessons);

        setFreeLessonMode(item.freeMode);

        setReservedPeriods(item.reserved || []);

        deleteClassSetup(item.id);

    };

    const deleteClassSetup = (id) => {

    setClassSettings(prev =>
        prev.filter(item => item.id !== id)
    );

};



    return (

<div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8">

<h2 className="text-3xl font-bold text-blue-700 mb-8">

Class Setup

</h2>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="font-semibold">

New Grade/Form

</label>

<div className="flex gap-2 mt-2">

<input

className="flex-1 border rounded-lg p-3"

value={newGrade}

onChange={(e)=>setNewGrade(e.target.value)}

placeholder="Example: G10"

/>

<button

type="button"

className="bg-green-600 text-white px-5 rounded-lg"

onClick={addGrade}

>

+ Add

</button>

</div>

</div>

<div>

<label className="font-semibold">

Grade/Form

</label>

<select

className="w-full border rounded-lg p-3 mt-2"

value={selectedGrade}

onChange={(e)=>setSelectedGrade(e.target.value)}

>

<option value="">

Select Grade

</option>

{grades.map((g,index)=>(

<option

key={index}

value={g.name || g}

>

{g.name || g}

</option>

))}

</select>

</div>

</div>

{/* ---------------- Streams ---------------- */}

<div className="mt-8">

<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="font-semibold">

New Stream

</label>

<div className="flex gap-2 mt-2">

<input

className="flex-1 border rounded-lg p-3"

placeholder="Example: G"

value={newStream}

onChange={(e)=>setNewStream(e.target.value)}

/>

<button

type="button"

className="bg-green-600 hover:bg-green-700 text-white px-5 rounded-lg"

onClick={addStream}

>

+ Add

</button>

</div>

</div>

<div>

<label className="font-semibold">

Lessons Per Day

</label>

<input

type="number"

min="1"

max="15"

className="w-full border rounded-lg p-3 mt-2"

value={lessonsPerDay}

onChange={(e)=>

setLessonsPerDay(Number(e.target.value))

}

/>

</div>

</div>

</div>

{/* ---------------- Stream Selection ---------------- */}

<div className="mt-8">

<h3 className="text-xl font-bold text-blue-700 mb-4">

Select Streams

</h3>

<div className="grid md:grid-cols-3 gap-3">

{streams
.filter(s=>s.name.startsWith(selectedGrade))
.map(stream=>(

<div

key={stream.id}

className="border rounded-lg p-3 flex justify-between items-center"

>

<label className="flex items-center gap-2">

<input

type="checkbox"

checked={selectedStreams.includes(stream.name)}

onChange={()=>toggleStream(stream.name)}

/>

{stream.name}

</label>

<button

type="button"

className="text-red-600 hover:text-red-800"

onClick={()=>deleteStream(stream.id)}

>

🗑

</button>

</div>

))}

</div>

</div>

{/* ---------------- Free Mode ---------------- */}

<div className="mt-8">

<label className="font-semibold">

Free Lesson Mode

</label>

<select

className="w-full border rounded-lg p-3 mt-2"

value={freeLessonMode}

onChange={(e)=>setFreeLessonMode(e.target.value)}

>

<option value="None">None</option>

<option value="Auto">Auto</option>

<option value="Morning First">Morning First</option>

<option value="Evening Last">Evening Last</option>

<option value="Morning & Evening">Morning & Evening</option>

<option value="Custom">Custom</option>

</select>

</div>

{/* ---------------- Reserved ---------------- */}

{freeLessonMode==="Custom" && (

<div className="mt-8">

<h3 className="font-bold text-blue-700 mb-3">

Reserved Periods

</h3>

<div className="grid md:grid-cols-4 gap-2">

{periods.map(period=>(

<label

key={period}

className="border rounded-lg p-2 flex gap-2 items-center"

>

<input

type="checkbox"

checked={reservedPeriods.includes(period)}

onChange={() => toggleReservedPeriod(period)}

/>

{period}

</label>

))}

</div>

</div>

)}

<div className="flex justify-end mt-8">

<button

type="button"

className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"

onClick={saveClassSetup}

>

💾 Save Class Setup

</button>

</div>

{/* ---------------- Table ---------------- */}

<table className="w-full mt-10 border-collapse">

<thead>

<tr className="bg-blue-700 text-white">

<th className="p-3">Grade</th>

<th className="p-3">Stream</th>

<th className="p-3">Lessons</th>

<th className="p-3">Mode</th>

<th className="p-3">Reserved</th>

<th className="p-3">Action</th>

</tr>

</thead>

<tbody>

{classSettings.map(item=>(

<tr

key={item.id}

className="border-b hover:bg-gray-50"

>

<td className="p-3">{item.grade}</td>

<td className="p-3">{item.stream}</td>

<td className="p-3">{item.lessons}</td>

<td className="p-3">{item.freeMode}</td>

<td className="p-3">

{(item.reserved||[]).join(", ")}

</td>

<td className="p-3 flex gap-2">

<button

className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"

onClick={()=>editClassSetup(item)}

>

Edit

</button>

<button

className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"

onClick={()=>deleteClassSetup(item.id)}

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