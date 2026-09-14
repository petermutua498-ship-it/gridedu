import { useEffect, useMemo, useState } from "react";

export default function TeacherAssignment({
  teacherNames = [],
  subjects = [],
  streams = [],
  subjectChoices = [],

  selectedTeacher,
  setSelectedTeacher,

  selectedSubject,
  setSelectedSubject,

  selectedStreams = [],
  toggleStream,

  assignedLoad,
  setAssignedLoad,

  assignedDoubles,
  setAssignedDoubles,

  teacherSubjects = [],
  setTeacherSubjects,

  deleteAssignment
}) {
  const [editingId, setEditingId] = useState(null);

  // ========================================
  // NORMALIZE TEACHERS
  // ========================================

  const teachers = useMemo(() => {
    return (teacherNames || []).map((teacher) => {
      if (typeof teacher === "string") {
        return {
          id: teacher,
          name: teacher
        };
      }

      return {
        id: teacher.id ?? teacher.name,
        name: teacher.name
      };
    });
  }, [teacherNames]);

  // ========================================
  // NORMALIZE STREAMS
  // ========================================

  const streamList = useMemo(() => {
    return (streams || []).map((stream) => {
      if (typeof stream === "string") {
        return {
          id: stream,
          name: stream
        };
      }

      return {
        id: stream.id ?? stream.name,
        name: stream.name
      };
    });
  }, [streams]);

  // ========================================
  // NORMALIZE SUBJECTS
  // ========================================

  const subjectList = useMemo(() => {
    return (subjects || []).map((subject) => {
      if (typeof subject === "string") {
        return {
          id: subject,
          name: subject,
          weeklyLessons: 5,
          doubleLesson: false
        };
      }

      return {
        id: subject.id ?? subject.name,
        name: subject.name,
        weeklyLessons:
          Number(subject.weeklyLessons) || 5,
        doubleLesson:
          subject.doubleLesson === true
      };
    });
  }, [subjects]);

  // ========================================
  // SELECTED SUBJECT INFORMATION
  // ========================================

  const selectedSubjectInfo = useMemo(() => {
    return subjectList.find(
      (subject) => subject.name === selectedSubject
    );
  }, [subjectList, selectedSubject]);

  // ========================================
  // AUTOMATICALLY LOAD SUBJECT SETTINGS
  // ========================================

  useEffect(() => {
    if (!selectedSubjectInfo) return;

    if (
      assignedLoad === "" ||
      assignedLoad === undefined ||
      assignedLoad === null
    ) {
      setAssignedLoad(
        selectedSubjectInfo.weeklyLessons
      );
    }

    if (
      assignedDoubles === "" ||
      assignedDoubles === undefined ||
      assignedDoubles === null
    ) {
      setAssignedDoubles(
        selectedSubjectInfo.doubleLesson
          ? Math.floor(
              selectedSubjectInfo.weeklyLessons / 2
            )
          : 0
      );
    }
  }, [
    selectedSubjectInfo,
    assignedLoad,
    assignedDoubles,
    setAssignedLoad,
    setAssignedDoubles
  ]);

  // ========================================
  // SUBJECT CHANGE
  // ========================================

  function handleSubjectChange(e) {
    const value = e.target.value;

    setSelectedSubject(value);

    const subject = subjectList.find(
      (item) => item.name === value
    );

    if (!subject) {
      setAssignedLoad("");
      setAssignedDoubles("");
      return;
    }

    setAssignedLoad(subject.weeklyLessons);

    setAssignedDoubles(
      subject.doubleLesson
        ? Math.floor(subject.weeklyLessons / 2)
        : 0
    );
  }

  // ========================================
  // SAVE ASSIGNMENT
  // ========================================

  function saveAssignment() {
    if (!selectedTeacher) {
      alert("Select a teacher.");
      return;
    }

    if (!selectedSubject) {
      alert("Select a subject.");
      return;
    }

    if (
      !selectedStreams ||
      selectedStreams.length === 0
    ) {
      alert("Select at least one stream.");
      return;
    }

    const subjectInfo = subjectList.find(
      (subject) =>
        subject.name === selectedSubject
    );

    const lessons =
      Number(assignedLoad) ||
      subjectInfo?.weeklyLessons ||
      5;

    const doubles =
      Number(assignedDoubles) || 0;

    if (lessons <= 0) {
      alert("Weekly lessons must be greater than 0.");
      return;
    }

    if (doubles < 0) {
      alert("Double lessons cannot be negative.");
      return;
    }

    if (doubles * 2 > lessons) {
      alert(
        "Double lessons cannot exceed the weekly lesson load."
      );
      return;
    }

    // ========================================
    // CHECK DUPLICATES
    // ========================================

    const duplicate = teacherSubjects.find(
      (item) => {

        if (
          editingId &&
          (item.id === editingId ||
            item.recordId === editingId)
        ) {
          return false;
        }

        if (
          item.teacher !== selectedTeacher ||
          item.subject !== selectedSubject
        ) {
          return false;
        }

        const existingStreams =
          item.streams || [];

        return selectedStreams.some(
          (stream) =>
            existingStreams.includes(stream)
        );
      }
    );

    if (duplicate) {
      alert(
        "This teacher already has this subject assigned to one of the selected streams."
      );
      return;
    }

    // ========================================
    // CREATE RECORD
    // ========================================

    const record = {
      id:
        editingId ||
        Date.now() + Math.random(),

      recordId:
        editingId ||
        Date.now() + Math.random(),

      teacher: selectedTeacher,

      subject: selectedSubject,

      streams: [...selectedStreams],

      lessons,

      doubles,

      // Useful for the timetable engine
      weeklyLessons: lessons,

      doubleLessons: doubles,

      isDoubleLesson:
        doubles > 0,

      createdAt:
        new Date().toISOString()
    };

    let updated;

    if (editingId) {

      updated = teacherSubjects.map(
        (item) =>
          item.id === editingId ||
          item.recordId === editingId
            ? record
            : item
      );

    } else {

      updated = [
        ...teacherSubjects,
        record
      ];

    }

    setTeacherSubjects(updated);

    localStorage.setItem(
      "teacherSubjects",
      JSON.stringify(updated)
    );

    clearForm();
  }

  // ========================================
  // CLEAR FORM
  // ========================================

  function clearForm() {
    setSelectedTeacher("");
    setSelectedSubject("");
    setSelectedStreams([]);
    setAssignedLoad("");
    setAssignedDoubles("");
    setEditingId(null);
  }

  // ========================================
  // EDIT
  // ========================================

  function editAssignment(item) {

    setEditingId(
      item.id ?? item.recordId
    );

    setSelectedTeacher(
      item.teacher || ""
    );

    setSelectedSubject(
      item.subject || ""
    );

    setSelectedStreams(
      [...(item.streams || [])]
    );

    setAssignedLoad(
      item.lessons ??
      item.weeklyLessons ??
      5
    );

    setAssignedDoubles(
      item.doubles ??
      item.doubleLessons ??
      0
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // ========================================
  // DELETE
  // ========================================

  function handleDelete(id) {

    if (
      !window.confirm(
        "Delete this teacher assignment?"
      )
    ) {
      return;
    }

    if (deleteAssignment) {
      deleteAssignment(id);
      return;
    }

    const updated =
      teacherSubjects.filter(
        (item) =>
          item.id !== id &&
          item.recordId !== id
      );

    setTeacherSubjects(updated);

    localStorage.setItem(
      "teacherSubjects",
      JSON.stringify(updated)
    );
  }

  // ========================================
  // TOGGLE STREAM
  // ========================================

  function handleToggleStream(streamName) {

    if (toggleStream) {
      toggleStream(streamName);
      return;
    }

    // Fallback if App.jsx doesn't provide
    // toggleStream
    const exists =
      selectedStreams.includes(streamName);

    if (exists) {

      setSelectedStreams(
        selectedStreams.filter(
          (stream) =>
            stream !== streamName
        )
      );

    } else {

      setSelectedStreams([
        ...selectedStreams,
        streamName
      ]);

    }
  }

  // ========================================
  // SELECT ALL STREAMS
  // ========================================

  function selectAllStreams() {

    setSelectedStreams(
      streamList.map(
        (stream) => stream.name
      )
    );
  }

  function clearStreams() {
    setSelectedStreams([]);
  }

  // ========================================
  // GROUP ASSIGNMENTS BY TEACHER
  // ========================================

  const groupedTeachers =
    useMemo(() => {

      const groups = {};

      teacherSubjects.forEach(
        (item) => {

          const teacher =
            item.teacher ||
            "Unknown Teacher";

          if (!groups[teacher]) {
            groups[teacher] = [];
          }

          groups[teacher].push(item);
        }
      );

      return groups;

    }, [teacherSubjects]);

  // ========================================
  // RENDER
  // ========================================

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl p-8">

      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold text-blue-700">
            Teacher Assignment
          </h2>

          <p className="text-gray-500 mt-1">
            Assign teachers to subjects and streams.
          </p>

        </div>

        {editingId && (

          <button
            type="button"
            onClick={clearForm}
            className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-lg"
          >
            Cancel Edit
          </button>

        )}

      </div>

      {/* ================================== */}
      {/* TEACHER */}
      {/* ================================== */}

      <div className="mb-6">

        <label className="font-semibold">
          Teacher
        </label>

        <select
          value={selectedTeacher || ""}
          onChange={(e) =>
            setSelectedTeacher(e.target.value)
          }
          className="w-full border rounded-lg p-3 mt-2"
        >

          <option value="">
            Select Teacher
          </option>

          {teachers.map((teacher) => (

            <option
              key={teacher.id}
              value={teacher.name}
            >
              {teacher.name}
            </option>

          ))}

        </select>

      </div>

      {/* ================================== */}
      {/* SUBJECT */}
      {/* ================================== */}

      <div className="mb-6">

        <label className="font-semibold">
          Subject
        </label>

        <select
          value={selectedSubject || ""}
          onChange={handleSubjectChange}
          className="w-full border rounded-lg p-3 mt-2"
        >

          <option value="">
            Select Subject
          </option>

          {subjectList.map((subject) => (

            <option
              key={subject.id}
              value={subject.name}
            >
              {subject.name}
              {" "}
              ({subject.weeklyLessons}
              {" "}
              lessons)
              {subject.doubleLesson
                ? " — DOUBLE"
                : ""}
            </option>

          ))}

        </select>

        {/* Subject information */}

        {selectedSubjectInfo && (

          <div className="mt-2 bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">

            <strong>
              {selectedSubjectInfo.name}
            </strong>

            <span className="ml-3">
              Weekly lessons:
              {" "}
              {selectedSubjectInfo.weeklyLessons}
            </span>

            {selectedSubjectInfo.doubleLesson && (

              <span className="ml-3 text-blue-700 font-semibold">
                Double lesson subject
              </span>

            )}

          </div>

        )}

      </div>

      {/* ================================== */}
      {/* STREAMS */}
      {/* ================================== */}

      <div className="mb-6">

        <div className="flex justify-between items-center mb-3">

          <label className="font-semibold">
            Streams
          </label>

          <div className="flex gap-2">

            <button
              type="button"
              onClick={selectAllStreams}
              className="text-sm bg-blue-600 text-white px-3 py-1 rounded"
            >
              Select All
            </button>

            <button
              type="button"
              onClick={clearStreams}
              className="text-sm bg-gray-500 text-white px-3 py-1 rounded"
            >
              Clear
            </button>

          </div>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">

          {streamList.map((stream) => {

            const selected =
              selectedStreams.includes(
                stream.name
              );

            return (

              <label
                key={stream.id}
                className={`
                  border rounded-lg p-3
                  flex items-center gap-2
                  cursor-pointer
                  ${
                    selected
                      ? "bg-blue-50 border-blue-500"
                      : "hover:bg-gray-50"
                  }
                `}
              >

                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() =>
                    handleToggleStream(
                      stream.name
                    )
                  }
                />

                <span>
                  {stream.name}
                </span>

              </label>

            );

          })}

        </div>

      </div>

      {/* ================================== */}
      {/* WEEKLY LOAD */}
      {/* ================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

        <div>

          <label className="font-semibold">
            Weekly Lessons
          </label>

          <input
            type="number"
            min="1"
            value={assignedLoad ?? ""}
            onChange={(e) =>
              setAssignedLoad(e.target.value)
            }
            className="w-full border rounded-lg p-3 mt-2"
          />

        </div>

        <div>

          <label className="font-semibold">
            Double Lessons
          </label>

          <input
            type="number"
            min="0"
            value={assignedDoubles ?? ""}
            onChange={(e) =>
              setAssignedDoubles(e.target.value)
            }
            className="w-full border rounded-lg p-3 mt-2"
          />

          <p className="text-sm text-gray-500 mt-1">
            Number of double blocks required per week.
          </p>

        </div>

      </div>

      {/* ================================== */}
      {/* SAVE */}
      {/* ================================== */}

      <div className="flex justify-end">

        <button
          type="button"
          onClick={saveAssignment}
          className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold"
        >
          {editingId
            ? "Update Assignment"
            : "💾 Save Assignment"}
        </button>

      </div>

      {/* ================================== */}
      {/* ASSIGNMENT SUMMARY */}
      {/* ================================== */}

      <div className="mt-12">

        <h3 className="text-2xl font-bold text-blue-700 mb-4">
          Teacher Assignments
        </h3>

        {Object.keys(groupedTeachers).length === 0 ? (

          <div className="border rounded-lg p-6 text-center text-gray-500">
            No teacher assignments yet.
          </div>

        ) : (

          Object.entries(groupedTeachers).map(
            ([teacher, assignments]) => (

              <div
                key={teacher}
                className="border rounded-xl mb-6 overflow-hidden"
              >

                {/* Teacher heading */}

                <div className="bg-blue-700 text-white px-5 py-3">

                  <h4 className="text-lg font-bold">
                    {teacher}
                  </h4>

                  <span className="text-sm">
                    {assignments.length}
                    {" "}
                    assignment
                    {assignments.length !== 1
                      ? "s"
                      : ""}
                  </span>

                </div>

                {/* Subject rows */}

                <div className="divide-y">

                  {assignments.map((item) => {

                    const id =
                      item.id ??
                      item.recordId;

                    const doubles =
                      item.doubles ??
                      item.doubleLessons ??
                      0;

                    const lessons =
                      item.lessons ??
                      item.weeklyLessons ??
                      0;

                    return (

                      <div
                        key={id}
                        className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                      >

                        <div>

                          <div className="font-semibold text-lg">

                            {item.subject}

                          </div>

                          <div className="text-sm text-gray-600">

                            Streams:
                            {" "}
                            {(item.streams || [])
                              .join(", ")}

                          </div>

                        </div>

                        <div className="flex items-center gap-3">

                          <span className="bg-gray-100 px-3 py-1 rounded text-sm">

                            {lessons}
                            {" "}
                            lessons/week

                          </span>

                          {doubles > 0 && (

                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-semibold">

                              {doubles}
                              {" "}
                              double
                              {doubles !== 1
                                ? "s"
                                : ""}

                            </span>

                          )}

                          <button
                            type="button"
                            onClick={() =>
                              editAssignment(item)
                            }
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(id)
                            }
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                          >
                            Delete
                          </button>

                        </div>

                      </div>

                    );
                  })}

                </div>

              </div>

            )
          )

        )}

      </div>

    </div>
  );
}