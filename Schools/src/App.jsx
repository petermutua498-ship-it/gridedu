import { useMemo, useState, useEffect } from "react";

export default function App() {

  /* =========================
     SYSTEM SETTINGS
  ========================= */

  const [currentTerm, setCurrentTerm] = useState("Term 1");
  const [currentYear, setCurrentYear] = useState("2026");

  const [examType, setExamType] = useState("Opener");
  const [examStartDate, setExamStartDate] = useState("");
  const [examEndDate, setExamEndDate] = useState("");
  
  const [schoolName, setSchoolName] = useState("");
  const [schoolLogo, setSchoolLogo] = useState("");
  const [examDuration, setExamDuration] = useState("8:00 - 10:00AM");
  const [principalName, setPrincipalName] = useState("");
  const [hodExams, setHodExams] = useState("");
  const [themeColor, setThemeColor] = useState("blue");
  const [schoolMotto, setSchoolMotto] = useState("");
  const [schoolContact, setSchoolContact] = useState("");

  /* =========================
     DAYS
  ========================= */

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  /* =========================
     MAIN STATES
  ========================= */
  const [subjects, setSubjects] = useState(
    JSON.parse(localStorage.getItem("subjects")) || []
  )
  const [streams, setStreams] = useState(
    JSON.parse(localStorage.getItem("streams")) || []
  );
  const [teacherLoad, setTeacherLoad] = useState(
    JSON.parse(localStorage.getItem("teacherLoad")) || []
  );
  const [teacherDoubles, setTeacherDoubles] = useState(
    JSON.parse(localStorage.getItem("teacherDoubles")) || []
  );
  const [teachers, setTeachers] = useState(
    JSON.parse(localStorage.getItem("teachers")) || []
  );
  const [periods, setPeriods] = useState(
    JSON.parse(localStorage.getItem("periods")) || []
  );

  const [classSubjectLoad, setClassSubjectLoad] = useState( 
    JSON.parse(localStorage.getItem("classSubjectLoad")) || {}
  );

  const [page, setPage] = useState("dashboard");

  /* =========================
     FORM STATES
  ========================= */

  const [newStream, setNewStream] = useState("");
  useEffect(() => {
    localStorage.setItem(
      "streams",
      JSON.stringify(streams)
    );
  }, [streams]);

  const [newSubject, setNewSubject] = useState("");
  useEffect(() => {
    localStorage.setItem(
      "subjects",
      JSON.stringify(subjects)
    );
  }, [subjects]);

  const [teacherSubject, setTeacherSubject] = useState("");
  useEffect(() => {
    localStorage.setItem(
      "classSubjectLoad",
      JSON.stringify(classSubjectLoad)
    );
  }, [classSubjectLoad]);
  
  const [teacherName, setTeacherName] = useState("");
  useEffect(() => {
    localStorage.setItem(
      "teachers",
      JSON.stringify(teachers)
    );
  }, [teachers]);

  const [newPeriod, setNewPeriod] = useState("");
  useEffect(() => {
    localStorage.setItem(
      "periods",
      JSON.stringify(periods)
    );
  }, [periods]);

  /* =========================
     SUBJECT CHOICE
  ========================= */

  const [selectedStream, setSelectedStream] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  /* =========================
     ADD FUNCTIONS
  ========================= */

  function addStream() {
    if (!newStream) return;

    setStreams([...streams, newStream]);
    setNewStream("");
  }

  function addSubject() {
    if (!newSubject) return;

    setSubjects([...subjects, newSubject]);
    setNewSubject("");
  }

  function addTeacher() {
    if (!teacherName || !teacherSubject) return;

    const newTeacher = {
    name: teacherName,
    subject: teacherSubject,
    load: Number(teacherLoad),
    doubles: Number(teacherDoubles),
    };

    setTeachers(
      [...teachers, newTeacher],
    );

    setTeacherSubject("");
    setTeacherName("");
    setTeacherLoad("");
    setTeacherDoubles("");
  }

  function addPeriod() {
    if (!newPeriod) return;

    setPeriods([...periods, newPeriod]);
    setNewPeriod("");
  }

  /* =========================
     SUBJECT CHOICE
  ========================= */

  function toggleSubject(subject) {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(
        selectedSubjects.filter((s) => s !== subject)
      );
    } else {
      setSelectedSubjects([
        ...selectedSubjects,
        subject,
      ]);
    }
  }

  function saveChosenSubjects() {
    if (!selectedStream) return;

    let loads = {};

    selectedSubjects.forEach((sub) => {
      loads[sub] = 5;
    });

    setClassSubjectLoad({
      ...classSubjectLoad,
      [selectedStream]: loads,
    });

    setSelectedSubjects([]);
  }

  /* =========================
     GENERATE TIMETABLE
  ========================= */

  function generateTimetable(stream) {

    const load = classSubjectLoad[stream] || {};

    let subjectPool = [];

    Oject.keys(load).forEach((suject) => {
      const teacher = teachers.find(
        (t) => t.subject === subject
      );

      const lessonCount = teacher?.load || 5;

      for (let i = 0; i < lessonCount; i++);
    })

    subjectPool = subjectPool.sort(
      () => Math.random() - 0.5
    );

    let timetable = {};

    days.forEach((day) => {
      timetable[day] = [];
    });

    let index = 0;

    days.forEach((day) => {

      for (let i = 0; i < periods.length; i++) {

        const subject =
          subjectPool[index % subjectPool.length];

        timetable[day].push({
          subject,
          teacher: teachers[subject] || "TBA",
        });

        index++;
      }
    });

    return timetable;
  }

  /* =========================
     GENERATED TIMETABLES
  ========================= */

  const generated = useMemo(() => {

    let result = {};

    streams.forEach((stream) => {
      result[stream] = generateTimetable(stream);
    });

    return result;

  }, [
    streams,
    periods,
    classSubjectLoad,
    teachers,
  ]);

  /* =========================
     EXAM TIMETABLE
  ========================= */

  function generateExamSchedule() {

    let exams = [];

    streams.forEach((stream) => {

      const subjectsForClass =
        Object.keys(classSubjectLoad[stream] || {});

      subjectsForClass.forEach((subject, index) => {

        exams.push({
          stream,
          subject,

          day:
            days[index % days.length],

          session:
            index % 3 === 0
              ? "Morning"
              : index % 3 === 1
              ? "MidMorning"
              : "Afternoon",
        });
      });
    });

    return exams;
  }

  const generatedExams =
    generateExamSchedule();

  /* =========================
     RETURN
  ========================= */

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-6">

      <div className="max-w-7xl mx-auto">

      {/* HEADER */}

      <h1 className="text-6xl font-extrabold text-center text-blue-900 mb-10 tracking-wide">
        GRIDEDU SYSTEM
      </h1>

      {/* BUTTONS */}

      <div className="flex flex-col gap-4 mb-8 w-72">

        <button
          onClick={() => setPage("streams")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg transition-all duration-300 text-left font-semibold"
        >
          Manage Streams
        </button>

        <button
          onClick={() => setPage("subjects")}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Manage Subjects
        </button>

        <button
          onClick={() => setPage("teachers")}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Manage Teachers
        </button>

        <button
          onClick={() => setPage("periods")}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Manage Periods
        </button>

        <button
          onClick={() => setPage("choices")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Subject Choices
        </button>

        <button
          onClick={() => setPage("timetable")}
          className="bg-black hover:bg-gray-800 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Generate Timetable
        </button>

        <button
          onClick={() => setPage("teacherView")}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Teacher Timetable
        </button>

        <button
          onClick={() => setPage("studentView")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Student Timetable
        </button>

        <button
          onClick={() => setPage("examTimetable")}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Exam Timetable
        </button>

        <button
          onClick={() => setPage("settings")}
          className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Settings
        </button>

        <div className="flex-1 p-8 overflow-auto"></div>

      </div>

      {/* STREAMS */}

      {page === "streams" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Streams
          </h2>

          <div className="flex flex-wrap gap-4 justify-left mb-10">

            <input
              value={newStream}
              onChange={(e) =>
                setNewStream(e.target.value)
              }
              placeholder="Enter Stream"
              className="border p-2 rounded"
            />

            <button
              onClick={addStream}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Add
            </button>

          </div>

          {streams.map((stream) => (

            <div
              key={stream}
              className="border p-3 rounded mb-2"
            >
              {stream}
            </div>

          ))}

        </div>

      )}

      {/* SUBJECTS */}

      {page === "subjects" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Subjects
          </h2>

          <div className="flex gap-2 mb-4">

            <input
              value={newSubject}
              onChange={(e) =>
                setNewSubject(e.target.value)
              }
              placeholder="Enter Subject"
              className="border p-2 rounded"
            />

            <button
              onClick={addSubject}
              className="bg-pink-600 text-white px-4 rounded"
            >
              Add
            </button>

          </div>

          {subjects.map((subject) => (

            <div
              key={subject}
              className="border p-3 rounded mb-2"
            >
              {subject}
            </div>

          ))}

        </div>

      )}

      {/* TEACHERS */}

      {page === "teachers" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Teachers
          </h2>

          <div className="flex gap-2 mb-4 flex-wrap">

            <select
              value={teacherSubject}
              onChange={(e) =>
                setTeacherSubject(e.target.value)
              }
              className="border p-2 rounded"
            >

              <option value="">
                Select Subject
              </option>

              {subjects.map((sub) => (

                <option key={sub}>
                  {sub}
                </option>

              ))}

            </select>

            <input
              value={teacherName}
              onChange={(e) =>
                setTeacherName(e.target.value)
              }
              placeholder="Teacher Name"
              className="border p-2 rounded"
            />

            <button
              onClick={addTeacher}
              className="bg-green-600 text-white px-4 rounded"
            >
              Add
            </button>

          </div>

        </div>

      )}

      {/* PERIODS */}

      {page === "periods" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Periods
          </h2>

          <div className="flex gap-2 mb-4">

            <input
              value={newPeriod}
              onChange={(e) =>
                setNewPeriod(e.target.value)
              }
              placeholder="8:00 - 9:00"
              className="border p-2 rounded"
            />

            <button
              onClick={addPeriod}
              className="bg-orange-600 text-white px-4 rounded"
            >
              Add
            </button>

          </div>

        </div>

      )}

      {/* SUBJECT CHOICES */}

      {page === "choices" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Subject Choices
          </h2>

          <select
            value={selectedStream}
            onChange={(e) =>
              setSelectedStream(e.target.value)
            }
            className="border p-2 rounded mb-4"
          >

            <option value="">
              Select Stream
            </option>

            {streams.map((stream) => (

              <option key={stream}>
                {stream}
              </option>

            ))}

          </select>

          <div className="grid grid-cols-2 gap-3 mb-4">

            {subjects.map((subject) => (

              <button
                key={subject}
                onClick={() =>
                  toggleSubject(subject)
                }
                className={`p-3 rounded border ${
                  selectedSubjects.includes(subject)
                    ? "bg-blue-600 text-white"
                    : "bg-white"
                }`}
              >
                {subject}
              </button>

            ))}

          </div>

          <button
            onClick={saveChosenSubjects}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Save Subject Choices
          </button>

        </div>

      )}

      {/* TIMETABLE */}

      <div id="printArea">

      {page === "timetable" && (

        <div>

          {streams.map((stream) => (

            <div
              key={stream}
              className="mb-10"
            >

              <h2 className="text-xl font-bold mb-3">
                {stream}
              </h2>

              <div className="flex items-center justify-between mb-6 bg-white text-black p-4 rounded-xl shadow">

                <div>
                  <h1 className="text-3xl font-bold">{schoolName}</h1>

                  <p className="text-gray-600">{currentTerm} - {currentYear}</p>
                </div>

                {schoolLogo && (
                  <img
                    src={schoolLogo}
                    alt="School Logo"
                    className="w-24 h-24 object-contain"
                  />
                )}

                <table className="w-full text-sm">

                  <thead className="bg-slate-800 text-white">

                    <tr>

                      <th className="p-3">
                        Day
                      </th>

                      {periods.map((period) => (

                        <th
                          key={period}
                          className="p-3"
                        >
                          {period}
                        </th>

                      ))}

                    </tr>

                  </thead>

                  <tbody>

                    {days.map((day) => (

                      <tr key={day}>

                        <td className="p-3 font-bold bg-slate-50">
                          {day}
                        </td>

                        {generated[stream]?.[day]?.map(
                          (cell, index) => (

                            <td
                              key={index}
                              className="p-3 text-center border"
                            >

                              <div className="font-medium">
                                {cell.subject}
                              </div>

                              <div className="text-xs text-gray-500">
                                {cell.teacher}
                              </div>

                            </td>

                          )
                        )}

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          ))}

        </div>

      )}
      </div>

      {/* EXAM TIMETABLE */}

      {page === "examTimetable" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-6">
            Exam Timetable
          </h2>

          <div className="flex gap-4 mb-6 flex-wrap">

            <select
              value={examType}
              onChange={(e) =>
                setExamType(e.target.value)
              }
              className="border p-2 rounded"
            >
              <option>Opener</option>
              <option>MidTerm</option>
              <option>EndTerm</option>
            </select>

            <select
              value={currentTerm}
              onChange={(e) =>
                setCurrentTerm(e.target.value)
              }
              className="border p-2 rounded"
            >
              <option>Term 1</option>
              <option>Term 2</option>
              <option>Term 3</option>
            </select>

          </div>

          <div className="flex gap-4 mb-6 flex-wrap">
            <input
              type="date"
              value={examStartDate}
              onChange={(e) => setExamStartDate(e.target.value)
              }
              className="border p-2 rounded text-black"
            />

            <input
              type="date"
              value={examEndDate}
              onChange={(e) => setExamEndDate(e.target.value)
              }
              className="border p-2 rounded text-black"
            />

            <button
              onclick={() => window.print()}
              className="bg-black text-white px-6 py-2 rounded"
              >
              Print Exam Timetable
            </button>
          </div>

          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold">
              SCHOOL EXAM TIMETABLE
            </h1>

            <p className="mt-2">{examType} Examination</p>

            <p>{currentTerm} - {currentYear}</p>

            <p className="mt-2">
              From: {examStartDate || "Not Set"}
            </p>

            <p>
              To: {examEndDate || "Not Set"}
            </p>
          </div>

          <table className="w-full text-sm">

            <thead className="bg-red-600 text-white">

              <tr>
                <th className="p-3">Day</th>
                <th className="p-3">Session</th>
                <th className="p-3">Stream</th>
                <th className="p-3">Subject</th>
              </tr>

            </thead>

            <tbody>

              {generatedExams.map((exam, index) => (

                <tr
                  key={index}
                  className="border-b"
                >

                  <td className="p-3">{exam.day}</td>
                  <td className="p-3">{exam.session}</td>
                  <td className="p-3">{exam.stream}</td>
                  <td className="p-3">{exam.subject}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {page === "settings" && (
        
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-2xl">

          <h2 className="text-4xl font-bold text-center mb-10 text-blue-900">
          System Settings
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

          {/* SCHOOL NAME */}

          <div>
            <label className="block mb-2 font-semibold">
              School Name
            </label>

            <input
              value={schoolName}
              onChange={(e) =>
                setSchoolName(e.target.value)
              }
              placeholder="Enter School Name"
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

          {/* LOGO */}

          <div>

            <label className="block mb-2 font-semibold">
              School Logo
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {

                const file = e.target.files[0];

                if (!file) return;

                const reader = new FileReader();

                reader.onloadend = () => {
                  setSchoolLogo(reader.result);
                };

                reader.readAsDataURL(file);

              }}
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

          {/* TERM */}

          <div>

            <label className="block mb-2 font-semibold">
              Current Term
            </label>

            <select
              value={currentTerm}
              onChange={(e) =>
                setCurrentTerm(e.target.value)
              }
              className="w-full border-2 p-3 rounded-xl"
            >

              <option>Term 1</option>
              <option>Term 2</option>
              <option>Term 3</option>

            </select>

          </div>

          {/* YEAR */}

          <div>

            <label className="block mb-2 font-semibold">
              Academic Year
            </label>

            <input
              value={currentYear}
              onChange={(e) =>
                setCurrentYear(e.target.value)
              }
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

          {/* PRINCIPAL */}

          <div>

            <label className="block mb-2 font-semibold">
              Principal Name
            </label>

            <input
              value={principalName}
              onChange={(e) =>
                setPrincipalName(e.target.value)
              }
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

          {/* HOD */}

          <div>

            <label className="block mb-2 font-semibold">
              HOD Exams
            </label>

            <input
              value={hodExams}
              onChange={(e) =>
                setHodExams(e.target.value)
              }
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

          {/* EXAM DURATION */}

          <div>

            <label className="block mb-2 font-semibold">
              Exam Duration
            </label>

            <input
              value={examDuration}
              onChange={(e) =>
                setExamDuration(e.target.value)
              }
              placeholder="8:00 AM - 10:00 AM"
              className="w-full border-2 p-3 rounded-xl"
            />

          </div>

        </div>

        {/* SAVE BUTTON */}

        <div className="mt-10 text-center">

          <button
            onClick={() => {

            localStorage.setItem(
              "schoolSettings",

              JSON.stringify({
                schoolName,
                schoolLogo,
                currentTerm,
                currentYear,
                principalName,
                hodExams,
                examDuration,
              })
            );

            alert("Settings Saved");

            }}
            className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-4 rounded-2xl shadow-xl text-lg"
          >
          Save Settings
          </button>

        </div>

        {/* PREVIEW */}

        <div className="mt-10 bg-slate-100 p-8 rounded-3xl">

          <h3 className="text-2xl font-bold mb-6">
            Preview
          </h3>

          {schoolLogo && (
            <img
              src={schoolLogo}
              alt="Logo"
              className="w-24 h-24 object-contain mb-4"
            />
          )}

          <p>
            <strong>School:</strong>
            {" "}
            {schoolName}
          </p>

          <p>
            <strong>Term:</strong>
            {" "}
            {currentTerm}
          </p>

          <p>
            <strong>Year:</strong>
            {" "}
            {currentYear}
          </p>

          <p>
            <strong>Principal:</strong>
            {" "}
            {principalName}
          </p>

          <p>
            <strong>HOD Exams:</strong>
            {" "}
            {hodExams}
          </p>

          <p>
            <strong>Exam Duration:</strong>
            {" "}
            {examDuration}
          </p>

        </div>
        </div>
      )}
    </div>
       
  </div>
  );
}
  
