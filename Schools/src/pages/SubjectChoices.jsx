import { useEffect, useState } from "react";

export default function SubjectChoices({

    grades,

    streams,

    subjects,

    subjectChoices,

    setSubjectChoices

}) {

    const [selectedGrade, setSelectedGrade] = useState("");

    const [selectedStream, setSelectedStream] = useState("");
    const [selectedOptionalSubjects, setSelectedOptionalSubjects] = useState("");

    const [selectedCompulsory, setSelectedCompulsory] = useState("");

    const [compulsorySubjects, setCompulsorySubjects] = useState([]);

    const [optional1, setOptional1] = useState("");

    const [optional2, setOptional2] = useState("");

    const [optional3, setOptional3] = useState("");

        useEffect(() => {

        const saved = localStorage.getItem("subjectChoices");

        if (saved) {

            setSubjectChoices(JSON.parse(saved));

        }

    }, []);

    useEffect(() => {

        localStorage.setItem(

            "subjectChoices",

            JSON.stringify(subjectChoices)

        );

    }, [subjectChoices]);

        const addCompulsorySubject = () => {

        if (!selectedCompulsory) return;

        if (compulsorySubjects.includes(selectedCompulsory)) {

            alert("Subject already added.");

            return;

        }

        setCompulsorySubjects(prev => [

            ...prev,

            selectedCompulsory

        ]);

        setSelectedCompulsory("");

        };

            const removeCompulsorySubject = (subject) => {

        setCompulsorySubjects(

            compulsorySubjects.filter(

                s => s !== subject

            )

        );

    };

        const clearForm = () => {

        setSelectedGrade("");

        setSelectedStream("");

        setSelectedCompulsory("");

        setCompulsorySubjects([]);

        setOptional1("");

        setOptional2("");

        setOptional3("");

    };

        const saveSubjectChoice = () => {

        if (!selectedGrade) {

            alert("Select Grade/Form");

            return;

        }

        if (!selectedStream) {

            alert("Select Stream");

            return;

        }

        if (compulsorySubjects.length === 0) {

            alert("Add compulsory subjects.");

            return;

        }

        const optional = [

            optional1,

            optional2,

            optional3

        ].filter(Boolean);

        setSubjectChoices(prev => [

            ...prev,

            {

                id: Date.now(),

                grade: selectedGrade,

                stream: selectedStream,

                compulsory: compulsorySubjects,

                optional

            }

        ]);

        clearForm();

    };

        const deleteSubjectChoice = (id) => {

        setSubjectChoices(

            subjectChoices.filter(

                item => item.id !== id

            )

        );

    };

        const editSubjectChoice = (item) => {

        setSelectedGrade(item.grade);

        setSelectedStream(item.stream);

        setCompulsorySubjects(item.compulsory || []);

        setOptional1(item.optional?.[0] || "");

        setOptional2(item.optional?.[1] || "");

        setOptional3(item.optional?.[2] || "");

        deleteSubjectChoice(item.id);

    };

        return (

<div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">

<h2 className="text-3xl font-bold text-blue-700 mb-8">

Subject Choices

</h2>

{/* ================= GRADE ================= */}

<div className="mb-6">

<label className="font-semibold">

Grade / Form

</label>

<select

className="w-full border rounded-lg p-3 mt-2"

value={selectedGrade}

onChange={(e)=>{

setSelectedGrade(e.target.value);

setSelectedStream("");

}}

>

<option value="">

Select Grade / Form

</option>

{grades.map((grade,index)=>(

<option

key={index}

value={grade.name || grade}

>

{grade.name || grade}

</option>

))}

</select>

</div>

{/* ================= STREAM ================= */}

<div className="mb-8">

<label className="font-semibold">

Stream

</label>

<select

className="w-full border rounded-lg p-3 mt-2"

value={selectedStream}

onChange={(e)=>setSelectedStream(e.target.value)}

>

<option value="">

Select Stream

</option>

{streams

.filter(stream=>

stream.name.startsWith(selectedGrade)

)

.map(stream=>(

<option

key={stream.id}

value={stream.name}

>

{stream.name.replace(selectedGrade,"").trim()}

</option>

))}

</select>

</div>

{/* ================= COMPULSORY SUBJECTS ================= */}

<div className="mb-8">

<h3 className="text-xl font-bold text-blue-700 mb-3">

Compulsory Subjects

</h3>

<div className="flex gap-3">

<select

className="flex-1 border rounded-lg p-3"

value={selectedCompulsory}

onChange={(e)=>

setSelectedCompulsory(e.target.value)

}

>

<option value="">

Select Subject

</option>

{subjects

.filter(subject=>

!compulsorySubjects.includes(subject.name)

)

.map(subject=>(

<option

key={subject.id}

value={subject.name}

>

{subject.name}

</option>

))}

</select>

<button

type="button"

onClick={addCompulsorySubject}

className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-lg"

>

Add

</button>

</div>

<div className="flex flex-wrap gap-2 mt-4">

{compulsorySubjects.map(subject=>(

<div

key={subject}

className="bg-blue-100 border border-blue-300 rounded-full px-3 py-2 flex items-center gap-2"

>

<span>

{subject}

</span>

<button

type="button"

onClick={()=>removeCompulsorySubject(subject)}

className="text-red-600 font-bold"

>

✖

</button>

</div>

))}

</div>

</div>

{/* ================= OPTIONAL SUBJECTS ================= */}

<div className="mb-8">

<h3 className="text-xl font-bold text-blue-700 mb-4">

Optional Subjects

</h3>

<div className="grid grid-cols-1 md:grid-cols-3 gap-4">

<div>

<label className="font-semibold">

Subject 1

</label>

<select
    className="w-full border rounded-lg p-3 mt-2"
    value={optional1}
    onChange={(e)=>setOptional1(e.target.value)}
>
    <option value="">Select Subject</option>

    {subjects.map(subject => (
        <option
            key={subject.id}
            value={subject.name}
        >
            {subject.name}
        </option>
    ))}
</select>

</div>

<div>

<label className="font-semibold">

Subject 2

</label>

<select
    className="w-full border rounded-lg p-3 mt-2"
    value={optional2}
    onChange={(e)=>setOptional2(e.target.value)}
>
    <option value="">Select Subject</option>

    {subjects
        .filter(subject =>
            !selectedOptionalSubjects.includes(subject.name) ||
            subject.name === optional2
        )
        .map(subject => (
            <option
                key={subject.id}
                value={subject.name}
            >
                {subject.name}
            </option>
        ))
    }

</select>

</div>

<div>

<label className="font-semibold">

Subject 3

</label>

<select
    className="w-full border rounded-lg p-3 mt-2"
    value={optional3}
    onChange={(e)=>setOptional3(e.target.value)}
>
    <option value="">Select Subject</option>

    {subjects
        .filter(subject =>
            !selectedOptionalSubjects.includes(subject.name) ||
            subject.name === optional3
        )
        .map(subject => (
            <option
                key={subject.id}
                value={subject.name}
            >
                {subject.name}
            </option>
        ))
    }

</select>

</div>

</div>

</div>

<div className="flex justify-end">

<button

type="button"

onClick={saveSubjectChoice}

className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg"

>

💾 Save Subject Choice

</button>

</div>

{/* ================= SAVED SUBJECT CHOICES ================= */}

<div className="mt-10">

<h3 className="text-2xl font-bold text-blue-700 mb-4">

Saved Subject Choices

</h3>

<table className="w-full border-collapse border">

<thead>

<tr className="bg-blue-700 text-white">

<th className="border p-3">

Grade

</th>

<th className="border p-3">

Stream

</th>

<th className="border p-3">

Compulsory

</th>

<th className="border p-3">

Optional

</th>

<th className="border p-3">

Action

</th>

</tr>

</thead>

<tbody>

{subjectChoices.length===0 ? (

<tr>

<td

colSpan="5"

className="border p-4 text-center"

>

No Subject Choices Saved

</td>

</tr>

) : (

subjectChoices.map(item=>(

<tr

key={item.id}

className="hover:bg-gray-50"

>

<td className="border p-3">

{item.grade}

</td>

<td className="border p-3">

{item.stream.replace(item.grade,"").trim()}

</td>

<td className="border p-3">

{item.compulsory.join(", ")}

</td>

<td className="border p-3">

{item.optional.filter(Boolean).join(" / ")}

</td>

<td className="border p-3">

<div className="flex justify-center gap-2">

<button

type="button"

onClick={()=>editSubjectChoice(item)}

className="bg-yellow-500 text-white px-3 py-1 rounded"

>

Edit

</button>

<button

type="button"

onClick={()=>deleteSubjectChoice(item.id)}

className="bg-red-600 text-white px-3 py-1 rounded"

>

Delete

</button>

</div>

</td>

</tr>

))

)}

</tbody>

</table>

</div>

</div>

);

}