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
  const [teacherLoad, setTeacherLoad] = useState("");
  const [teacherClass, setTeacherClass] = useState("");
  const [teacherDoubles, setTeacherDoubles] = useState("");
  const [teacherNames, setTeacherNames] = useState(
    JSON.parse(localStorage.getItem("teacherNames")) || []
  );
  const [teacherSubjects, setTeacherSubjects] = useState(
    JSON.parse(localStorage.getItem("teacherSubjects")) || []
  );
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [assignedLoad, setAssignedLoad] = useState("");
  const [assignedDoubles, setAssignedDoubles] = useState("");
  const [newTeacherName, setNewTeacherName] = useState("");
  const [teachers, setTeachers] = useState(
    JSON.parse(localStorage.getItem("teachers")) || []
  );
  const [periods, setPeriods] = useState(
    JSON.parse(localStorage.getItem("periods")) || []
  );
  const [subjectGroups, setSubjectGroups] = useState(
    JSON.parse(localStorage.getItem("subjectGroups")) 
    || []
  );
  const [subjectA, setSubjectA] = useState("");
  const [subjectB, setSubjectB] = useState("");
  const [subjectC, setSubjectC] = useState("");
  const [newGroup, setNewGroup] = useState("");
  const [activities, setActivities] = useState(
    JSON.parse(localStorage.getItem("activities")) || 
    []
  );
  const [newActivity, setNewActivity] =useState("")
  const [classSubjectLoad, setClassSubjectLoad] = useState( 
    JSON.parse(localStorage.getItem("classSubjectLoad")) || {}
  );

  const [selectedStreams, setSelectedStreams] = useState([]);

  const toggleStream = (stream) => {
    setSelectedStreams((prev) => 
      prev.includes(stream)
        ? prev.filter((s) => s !== stream)
        : [...prev, stream]
    );
  };
 
  const totalTeachers = teachers.length;
  const totalSubjects = subjects.length;
  const totalStreams = streams.length;
  const totalPeriods = periods.length;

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

  useEffect(() => {
    const savedAssignments = 
    JSON.parse(
      localStorage.getItem("teacherSubjects")
    ) || [];

    setTeacherSubjects(savedAssignments);
  }, []);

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

  function addTeacherName() {
    if (!newTeacherName) return;

    const updated = [
      ...teacherNames,
      newTeacherName
    ];

    setTeacherNames(updated);

    localStorage.setItem(
      "teacherNames",
      JSON.stringify(updated)
    );

    setNewTeacherName("");
  }

  function addTeacher() {
    if (!teacherName || !teacherSubject) return;

    const newTeacher = {
      name: teacherName,
      subject: teacherSubject,
      streams: selectedStream,
      load: Number(teacherLoad),
      doubles: Number(teacherDoubles),
    };

    setTeachers(
      [...teachers, newTeacher],
    );

    setTeacherName("");
    setTeacherSubject("");
    setTeacherLoad("");
    setTeacherDoubles("");
  }

  function addTeacherSubject() {
    setTeacherSubjects([
      ...teacherSubjects,
      {
        teacher: selectedTeacher,
        subject: selectedSubject,
        class: selectedClass,
      },
    ]);

    setSelectedTeacher("");
    setSelectedSubject("");
    setSelectedClass("");
  }

  function addPeriod() {
    if (!newPeriod) return;

    setPeriods([...periods, newPeriod]);
    setNewPeriod("");
  }

  function saveAssignment() {
    if (
      !selectedTeacher ||
      !selectedSubject ||
      !selectedStreams.length === 0 
    ) return;

    selectedStreams.forEach((stream) => {
      setTeacherSubjects((prev) => [
        ...prev,
        {
          teacher: selectedTeacher,
          subject: selectedSubject,
          class: stream,
          lessons: Number(assignedLoad),
          doules: Number(assignedDoubles),
        },
      ]);
     
    });

    setTeacherSubjects([
      ...teacherSubjects,
      assignment
    ]);

    const updatedAssignmets = [
      ...teacherSubjects,
      assignment
    ];

    setTeacherSubjects(updatedAssignmets);

    localStorage.setItem(
      "teacherSubjects",
      JSON.stringify(updatedAssignmets)
    );

  }

  function deleteRecord(indexToDelete) {
    setTeacherSubjects(
      teacherSubjects.filter((_, index) => index !== indexToDelete)
    );
  }

  function addActivity() {
    if (!newActivity) return;

    setActivities([
      ...activities, newActivity
    ]);
   
    setNewActivity("");
  }

  function deleteActivity(activity) {
    setActivities(
      activities.filter(a => a !== activity)
    );
    
  }

  /* =========================
     SUBJECT CHOICE
  ========================= */

  function saveChosenSubjects() {
    if (!selectedStream) return;

    let loads = {};

    setClassSubjectLoad({
      ...classSubjectLoad,
      [selectedStream]: selectedSubjects,
    });

    setSelectedSubjects([]);
  }

    function addSubjectGroup() {

      if (
        groupSubjects.length < 2 || 
        groupSubjects.length > 3
      ) {
        alert(
          "Select 2 or 3 subjects"
        );
        return;
      }

      const group = groupSubjects.join("/");

      const updated = [
        ...subjectGroups,
        group
      ];

      setSubjectGroups(updated);

      localStorage.setItem(
        "subjectGroups",
        JSON.stringify(updated)
      );

      setGroupSubjects([]);
    }

    function addSubjectGroup() {

      if (!subjectA || !subjectB) {
        alert("Select atleast 2 subjects");
        return;
      }

      let group = [subjectA, subjectB];

      if (subjectC) {
        group.push(subject);
      }

      const groupText = group.join("/");

      const updated = [...subjectGroups, groupText];

      setSubjectGroups(updated);

      localStorage.setItem(
        "subjectGroups",
        JSON.stringify(updated)
      );

      setSubjectA("");
      setSubjectB("");
      setSubjectC("");
    }

    function deleteSubjectGroups(group) {
      const updated = subjectGroups.filter(g => g !== group);

      setSubjectGroups(updated);
      localStorage.setItem("subjectGroups",
        JSON.stringify(updated)
      );
    }

  /* =========================
     GENERATE TIMETABLE
  ========================= */

  function generateTimetable(stream) {

    const load = classSubjectLoad[stream] || [];

    let subjectPool = [];

    load.forEach((subject) => {
      const teacher = Array.isArray(teachers)
      ? teachers.find(
        (t) => t.subject === subject
      )
      : null;

      const lessonCount = teacher?.load || 5;

      for (let i = 0; i < lessonCount; i++) {
        subjectPool.push(subject);
      }
    });

    if (subjectPool.length === 0) {
      return {};
    }

    subjectPool.sort(() => Math.random() - 0.5);

    const timetable = {};

    days.forEach((day) => {
      timetable[day] = [];
    });

    let index = 0;

    days.forEach((day) => {

      for (let p = 0; p < periods.length; p++) {

        const subject =
          subjectPool[index % subjectPool.length];

        const teacher = teachers.find(
          (t) => t.subject === subject
        );

        timetable[day].push({
          subject,
          teacher: teacher?.name || "TBA",
        });

        index++;
      }
    });

    return timetable;
  }

  /* =========================
     GENERATED TIMETABLES
  ========================= */
  const [generated, setGenerated] = useState({});
  const [generatedExams,setGeneratedExams] = useState([]);
  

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

    <button
      onClick={() => 
        setGeneratedExams(generateExamSchedule())
      }
      className="bg-red-600 text-white px-4 py-2 rounded mb-4"
    >
      Generate Exam Timetable
    </button>

    return exams;
  }

  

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
      <div className="flex gap-6">

      <div className="w-72 flex flex-col gap-4">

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
          onClick={() => setPage("assignments")}
          className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
          >
            Teacher Subjects
          </button>

        <button 
          onClick={() => setPage("teacherRecords")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Teacher Records
        </button>

        <button
          onClick={() => setPage("periods")}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Manage Periods
        </button>

        <button
          onClick={() => setPage("activities")}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Manage Activities
        </button>

        <button
          onClick={() => setPage("choices")}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Subject Choices
        </button>

        <button 
          onClick={() => setPage("statistics")}
          className="bg-red-600 hover:bg-red-800 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
          >
            Statistics
          </button>

        <button
          onClick={() => setPage("timetable")}
          className="bg-black hover:bg-gray-800 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Generate Timetable
        </button>

        <button
          onClick={() => setPage("masterTimetable")}
          className="bg-slate-700 hover:bg-slate-700 text-white px-6 py-4 rounded-full shadow-lg transitional-all duration-300 text-left font-semibold"
        >
          Master Timetable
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

        <div className="mt-4">
          <h3 className="font-bold mb-2">Selected Subjects</h3>

          {selectedSubjects.map((sub) => (
            <span 
              key={sub}
              className="inline-block bg-green-100 px-3 py-1 rounded-full mr-2 mb-2"
            >
              {sub}
            </span>
          ))}
        </div>

      </div>

      <div className="flex-1">

      {/* STREAMS */}

      {page === "streams" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Streams
          </h2>

          <div className="flex flex-wrap gap-2 mt-4">

            <input
              value={newStream}
              onChange={(e) =>
                setNewStream(e.target.value)
              }
              placeholder="Enter Stream"
              className="border p-2 rounded w-48"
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
              className="inline-flex items-center gap-2 border px-3 py-2 rounded-full mb-2 mr-2 bg-blue-50"
            >
              <span>{stream}</span>

              <button 
                onClick={() => 
                  setStreams(
                    streams.filter((s) => s !== stream)
                  )
                }
                className="bg-red-500 text-white px-2 rounded-full text-xs"
              >
                x
              </button>
              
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

          <div className="flex flex-wrap gap-2 mt-4">

            <input
              value={newSubject}
              onChange={(e) =>
                setNewSubject(e.target.value)
              }
              placeholder="Enter Subject"
              className="border p-2 rounded w-48"
            />

            <button
              onClick={addSubject}
              className="bg-pink-600 text-white px-4 rounded"
            >
              Add
            </button>

          </div>

          {subjects.map((subject, index) => (

            <div
              key={index}
              className="flex justify-between items-center border p-2 rounded w-28 cols-2"
            >
              <span>{subject}</span>
            
              <button
                onClick={() => 
                  setSubjects(
                    subjects.filter((s) => s !== subject)
                  )
                }
                className="bg-red-500 text-white px-2 rounded-28 text-xs"
              >
                X
              </button>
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

          <input
            value={newTeacherName}
            onChange={(e) => setNewTeacherName(e.target.value)}
            placeholder="Teacher Name"
            className="border p-2 rounded"
          />
          
          <button
            onClick={addTeacherName}
            className="bg-green-600 text-white px-4 rounded w-18"
          >
            Add
          </button>

          <div className="mt-4">
            {teacherNames.map((teacher, index) => (
              <div 
                key={index}
                className="border p-3 w-40 rounded mb-4 bg-white"
              >
                <span>{teacher}</span>

                <button onClick={() => {
                  const updated = teacherNames.filter((_, i) => i !== index);

                  setTeacherNames(updated);

                  localStorage.setItem(
                    "teacherNames",
                    JSON.stringify(updated)
                  );
                }}
                className="top-2 right-2 bg-red-600 text-white px-2 rounded-full text-xs"
                >
                  x
                </button>
              </div>
            ))}

          </div>

        </div>

      )}

      {/* TEACHER SUBJECTS */}

      {page === "assignments" && (
        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Teacher Subjects
          </h2>

          <select
            value={selectedTeacher}
            onChange={(e) => 
              setSelectedTeacher(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Select Teacher</option>

            {teacherNames.map((teacher) => (
              <option 
              key={teacher}
              value={teacher}
              >
                {teacher}
              </option>
            ))}
          </select>

          <select
            value={selectedSubject}
            onChange={(e) => 
              setSelectedSubject(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Select Subject</option>

            {subjects.map((subject) => (
              <option 
              key={subject}
              value={subject}
              >
                {subject}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={assignedLoad}
            onChange={(e) => setAssignedLoad(e.target.value)}
            placeholder="Lessons"
            className="border p-2 rounded w-24"
          />

          <input
            type="number"
            value={assignedDoubles}
            onChange={(e) => setAssignedDoubles(e.target.value)}
            placeholder="Doubles"
            className="border p-2 rounded w-24"
          />

          <div className="mt-2 mb-2">
            {streams.map((stream) => (
              <label key={stream} className="mr-4">
                <input
                  type="checkbox"
                  checked={selectedStreams.includes(stream)}
                  onChange={() => toggleStream(stream)}
                />
                {" "}
                {stream}
              </label>
            ))}
          </div>

          <button
            onClick={saveAssignment}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Assign
          </button>

        </div>
      )}

      {/* TEACHER RECORDS */}

      {page === "teacherRecords" && (

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">
          Teachers Records
        </h2>

        {teacherNames.map((teacher) => {

          const records = 
          teacherSubjects.filter(
            (a) => a.teacher === teacher
          );

          <div className="grid grid-cols-5 gap-4 font-bold border-b pb-2">
            <div>Subject</div>
            <div>Class</div>
            <div>Lessons</div>
            <div>Doubles</div>
            <div>Action</div>
          </div>

          return(
            <div 
            key={teacher}
            className="border p-4 rounded mb-3 bg-white"
          >
            <h2 className="font-bold text-lg">{teacher}</h2>

            {records.map ((r, index) => (

              <div
                key={index}
                className="border -b py-2"
              >
               <div>{r.subject}</div>
               <div>{r.class}</div>
               <div>{r.lessons}</div>
               <div>{r.doubles}</div>

                <button
                  onClick={() => deleteRecord(r.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded ml-2"
                >
                  x
                </button>
              
              </div>

            ))}
          
                
            
          </div>
          )
          
        })}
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
              placeholder="8:00-9:00AM"
              className="border p-cols-2 rounded w-30 max-w-sm"
            />

            <button
              onClick={addPeriod}
              className="bg-orange-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">

            <div className="mt-4 gap-2">

              {periods.map((period, index) => (
                <div
                  key={index}
                  className="border p-3 rounded mb-2 flex justify-between"
                >
                  <span>{period}</span>

                  <button onClick={() => 
                    setPeriods(
                      periods.filter((_, i) => i !== index)
                      )
                    }
                    className="bg-red-500 text-white px-2 py-1 rounded text-xs ml-2"
                  >
                    x
                  </button>
                </div>
              ))}
               
            </div>

          </div>

        </div>

      )}

      {/* MANAGE ACTIVITIES */}

      {page === "activities" && (
        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Manage Activities
          </h2>

          <input
            value={newActivity}
            onChange={(e) => 
              setNewActivity(e.target.value)}
            placeholder="Enter Activity"
            className="border p-2 rounded w-30"
          />

          <button
            onClick={addActivity}
            className="bg-green-600 text-white px-4 py-2 rounded ml-2"
          >
            Add 
          </button> 

          {activities.map((act) => (
            <div 
              key={act}
              className="border p-2 rounded mb-2 flex justify-between w-60">
              <span>{act}</span>
              <button
                onClick={() => deleteActivity(act)}
                className="bg-red-500 text-white px-2 rounded text-xs"
              >
                x
              </button>
            </div>
          ))}

        </div>
      )}

      {/* SUBJECT CHOICES */}

      {page === "choices" && (
       
        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-4">
            Subject Choices
          </h2>

          <input 
            type="checkbox"
            checked={selectedStreams.includes(stream)}
            onChange={() => toggleStream(stream)}
          />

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
              <option key={stream}>{stream}</option>
            ))}

          </select>

          <div className="grid grid-cols-2 gap-1 mb-2">

           {subjectGroups.map((group, index) => (
            <div key={index}
            className="border p-2 rounded flex items-center gap-2"
            >
              <span>{group}</span>
              <button
                onClick={() => {
                  const updated = 
                    subjectGroups.filter((_, i) => i !== index);

                    setSubjectGroups(updated);

                    localStorage.setItem(
                      "subjectGroups",
                      JSON.stringify(updated)
                    );
                  }}
                  className="bg-red-500 text-white px-2 rounded"
                >
                  x
                </button>
                </div>
            
              ))}
          </div>

          <div className="flex gap-2 mb-4">
            <select
              value={subjectA}
              onChange={(e) => setSubjectA(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">Select Subject</option>

              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={subjectB}
              onChange={(e) => setSubjectB(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">Select Subject</option>

              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={subjectC}
              onChange={(e) => setSubjectC(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="">Select Subject</option>

              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button 
              onClick={addSubjectGroup}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add group
            </button>

            {selectedStream && (
              <div className="mt-4">
                <h3 className="font-bold mb-2">
                  {selectedStream} Subject Groups
                </h3>

                {(classSubjectLoad[selectedStream] || []).map(
                  (group, index) => (
                    <div 
                      key={index}
                      className="border p-2 rounded mb-2"
                    >
                      {group}
                      </div>
                  )
                )}
                </div>
            )}

            <div className="mt-6">
              <h3 className="font-bold mb-3">
                Saved Choices
              </h3>
            

            {Object.entries(classSubjectLoad).map(
              ([stream, subjects]) => (
                <div 
                  key={stream}
                  className="border p-3 rounded mb-2"
                >
                  <strong>{stream}</strong>

                  <div>
                    {Array.isArray(subjects)
                    ? subjects.join(", ")
                  :""}
                  </div>
                  </div>
              )
            )}
            </div>
            </div>

        </div>

      )}

      {/* TIMETABLE */}

      <div id="printArea">

      {page === "timetable" && (

        <div>

          <button 
            onClick={() => {
              
              const result = {};

              streams.forEach((stream) => {
                result[stream] = generateTimetable(stream);
              });

              setGenerated(result);
            }}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Generate Timetable
          </button>

          {streams.map((stream) => (

            <div
              key={stream}
              className="mb-10"
            >

              <h2 className="text-xl font-bold mb-3">
                {stream}
              </h2>

              <div className="text-center mb-4">
                 <div>
                  <h1 className="text-3xl font-bold">{schoolName}</h1>

                  <p className="text-gray-600">{currentTerm} - {currentYear}</p>
                </div>

                {schoolLogo && (
                  <img
                    src={schoolLogo}
                    alt="School Logo"
                    className="w-24 h-24 mx-auto mb-2 object-contain"
                  />
                )}

                <table className="w-full text-sm">

                  <thead className="bg-slate-800 text-white">

                    <tr>

                      <th className="p-1 text-xs">
                        Day
                      </th>

                      {periods.map((period, index) => (
                        <th
                          key={index}
                          className="p-1 text-xs"
                        >
                          {period}
                        </th>
                      ))}

                    </tr>

                  </thead>

                  <tbody>

                    {days.map((day) => (

                      <tr key={day}>

                        <td className="p-1 font-bold bg-slate-50">
                          {day}
                        </td>

                        {generated[stream]?.[day]?.map(
                          (cell, index) => (

                            <td
                              key={index}
                              className="p-1 text-xs text-center border"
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

      {/* MASTER TIMETABLE */}

      {page === "masterTimetable" && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4"
          >
            Master Timetable
          </h2>

          <table className="bg-white-800 text-black">

            <thead>
              <tr>
                <th className="p-2">
                  Day
                </th>

                <th className="p-2">
                  Stream
                </th>

                {periods.map((period, index) => (
                  <th 
                    key={index}
                    className="p-2" 
                  >
                    {period}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              {days.map((day) => (
                streams.map((stream, streamIndex) => (
                  <tr key={`${day}-${stream}`}>
                    {streamIndex === 0 && (
                      <td 
                        rowSpan={streams.length}
                        className="border p-2 font-bold bg-slate-100"
                      >
                        {day}
                      </td>
                    )}

                    <td className="border p-2 font-bold">
                      {stream}
                    </td>

                    {generated[stream]?.[day]?.map((cell, index) => (
                      <td
                        key={index}
                        className="border p-2 text-center"
                      >
                        <div>{cell.subject}</div>
                        <div className="text-xs text-gray-500">{cell.teacher}</div>
                      </td>
                    ))}
                  </tr>
                ))
              ))}
            </tbody>
          </table>
        </div>

      )}

      {/* EXAM TIMETABLE */}

      {page === "examTimetable" && (

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-2xl font-bold mb-6">
            Exam Timetable
          </h2>

          <button 
            onClick={() => 
              setGeneratedExams(generatedExamSchedule())
            }
            className="bg-red-600 text-white px-4 py-2 rounded mb-4"
          >
            Generate Exam Timetable
          </button>

          <div className="flex gap-4 mb-6 flex-wrap">

            <select
              value={examType}
              onChange={(e) =>
                setExamType(e.target.value)
              }
              className="border p-2 rounded w-48"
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
              className="border p-2 rounded w-48"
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
              className="border p-2 rounded text-black w-48"
            />

            <input
              type="date"
              value={examEndDate}
              onChange={(e) => setExamEndDate(e.target.value)
              }
              className="border p-2 rounded text-black w-48"
            />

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

              <div>
                ________________________
                {principalName}
                
              </div>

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

              <div>
                ________________________
                {hodExams}
                
              </div>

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


            <button
              onClick={() => window.print()}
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

      {/*STATISTICS */}

      {page === "statistics" && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border p-4 rounded">
          <h3 className="font-bold">
            Teachers ({teachers.length})
          </h3>

          {teachers.map((t, i) => (
            <div key={i}>{t.name}</div>
          ))}
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-bold">
              Subjects ({subjects.length})
            </h3>

            {subjects.map((s, i) => (
              <div key={i}>{s}</div>
            ))}
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-bold">
              Streams ({streams.length})
            </h3>

            {streams.map((s, i) => (
              <div key={i}>{s}</div>
            ))}
          </div>
          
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
      </div>
      </div>
  );
}
  
