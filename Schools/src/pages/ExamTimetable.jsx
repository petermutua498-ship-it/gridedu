import { useState } from 'react';

export default function ExamTimetable({
  examType,
  setExamType,
  currentTerm,
  setCurrentTerm,
  examStartDate,
  setExamStartDate,
  examEndDate,
  setExamEndDate,
  sessionName,
  setSessionName,
  sessionTime,
  setSessionTime,
  examSessions,
  setExamSessions,
  generateExamSchedule,
  generatedExams,
  setGeneratedExams,
  printExamTimetable,
  schoolLogo,
  schoolName,
  currentYear,
  principalName,
  setPrincipalName,
  hodExams,
  setHodExams,
  selectedForms = ["Grade 10", "Form 3", "Form 4"],
  setSelectedForms,
}) {
  const availableForms = ["Grade 10", "Form 3", "Form 4"];

  const handleFormToggle = (form) => {
    if (!setSelectedForms) return;
    if (selectedForms.includes(form)) {
      setSelectedForms(selectedForms.filter((f) => f !== form));
    } else {
      setSelectedForms([...selectedForms, form]);
    }
  };

  const handleGenerate = () => {
    if (typeof generateExamSchedule === "function") {
      // Pass selected filters into the generator function
      const schedule = generateExamSchedule({
        examType,
        currentTerm,
        examStartDate,
        examEndDate,
        selectedForms,
        examSessions,
      });
      setGeneratedExams(schedule || []);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Exam Timetable</h2>

      {/* Basic Settings Controls */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <select
          value={examType}
          onChange={(e) => setExamType(e.target.value)}
          className="border p-2 rounded w-48"
        >
          <option value="OPENER">OPENER</option>
          <option value="MIDTERM">MIDTERM</option>
          <option value="ENDTERM">ENDTERM</option>
        </select>

        <select
          value={currentTerm}
          onChange={(e) => setCurrentTerm(e.target.value)}
          className="border p-2 rounded w-48"
        >
          <option value="Term 1">Term 1</option>
          <option value="Term 2">Term 2</option>
          <option value="Term 3">Term 3</option>
        </select>

        <input
          type="date"
          value={examStartDate}
          onChange={(e) => setExamStartDate(e.target.value)}
          className="border p-2 rounded text-black w-48"
        />

        <input
          type="date"
          value={examEndDate}
          onChange={(e) => setExamEndDate(e.target.value)}
          className="border p-2 rounded text-black w-48"
        />
      </div>

      {/* Target Class/Form Selection */}
      <div className="mb-6">
        <label className="block font-semibold mb-2">Select Target Classes/Forms:</label>
        <div className="flex gap-4 flex-wrap">
          {availableForms.map((form) => (
            <label key={form} className="flex items-center gap-2 border p-2 rounded cursor-pointer bg-slate-50">
              <input
                type="checkbox"
                checked={selectedForms.includes(form)}
                onChange={() => handleFormToggle(form)}
                className="w-4 h-4"
              />
              <span>{form}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Session Management */}
      <div className="flex gap-4 mb-6 flex-wrap items-center">
        <input
          value={sessionName}
          onChange={(e) => setSessionName(e.target.value)}
          placeholder="Session Name (e.g. Session 1)"
          className="border p-2 rounded w-48"
        />

        <input
          value={sessionTime}
          onChange={(e) => setSessionTime(e.target.value)}
          placeholder="8:00 - 10:00AM"
          className="border p-2 rounded w-48"
        />

        <button
          type="button"
          onClick={() => {
            if (!sessionName || !sessionTime) return;
            const updated = [
              ...examSessions,
              {
                id: Date.now(),
                name: sessionName,
                time: sessionTime,
              },
            ];

            setExamSessions(updated);
            localStorage.setItem("examSessions", JSON.stringify(updated));
            setSessionName("");
            setSessionTime("");
          }}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Session
        </button>
      </div>

      {/* Configured Sessions Badges */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {examSessions.map((session) => (
          <div
            key={session.id}
            className="flex justify-between items-center border p-2 rounded bg-slate-50 gap-3"
          >
            <span>
              {session.name} ({session.time})
            </span>

            <button
              type="button"
              onClick={() => {
                const updated = examSessions.filter((s) => s.id !== session.id);
                setExamSessions(updated);
                localStorage.setItem("examSessions", JSON.stringify(updated));
              }}
              className="bg-red-600 text-white px-2 py-1 rounded text-xs font-bold"
            >
              x
            </button>
          </div>
        ))}
      </div>

      {/* Header Info / Signatures Input */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block mb-2 font-semibold">Principal Name</label>
          <input
            value={principalName}
            onChange={(e) => setPrincipalName(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-2 font-semibold">HOD Exams</label>
          <input
            value={hodExams}
            onChange={(e) => setHodExams(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mb-6 flex-wrap">
        <button
          type="button"
          onClick={handleGenerate}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Generate Exam Timetable
        </button>

        <button
          type="button"
          onClick={printExamTimetable}
          className="bg-black text-white px-6 py-2 rounded"
        >
          Print Exam Timetable
        </button>
      </div>

      {/* Printable Area */}
      <div id="examPrintArea" className="border p-4 rounded bg-white">
        <div className="text-center mb-6">
          {schoolLogo && (
            <img
              src={schoolLogo}
              alt="School Logo"
              className="mx-auto h-20 w-20 object-contain mb-2"
            />
          )}

          <h1 className="text-2xl font-bold uppercase">{schoolName}</h1>

          <h2 className="text-xl font-semibold mt-2 uppercase">
            {currentTerm} {examType} Examination Timetable
          </h2>

          <p className="text-sm">{currentYear}</p>
        </div>

        {generatedExams && generatedExams.length > 0 ? (
          <table className="w-full border text-sm border-collapse">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="border p-2">Day / Date</th>
                <th className="border p-2">Stream / Form</th>
                {examSessions.map((session) => (
                  <th key={session.id} className="border p-2">
                    <div>{session.name}</div>
                    <div className="text-xs font-normal">{session.time}</div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {generatedExams.map((exam, index) => {
                const isFirstRowOfDate =
                  index === 0 || generatedExams[index - 1].date !== exam.date;

                let rowSpanCount = 1;
                if (isFirstRowOfDate) {
                  for (let i = index + 1; i < generatedExams.length; i++) {
                    if (generatedExams[i].date === exam.date) {
                      rowSpanCount++;
                    } else {
                      break;
                    }
                  }
                }

                return (
                  <tr key={index}>
                    {isFirstRowOfDate && (
                      <td
                        rowSpan={rowSpanCount}
                        className="border p-2 font-medium bg-slate-50 align-middle text-center"
                      >
                        <div>{exam.day}</div>
                        <div className="text-xs text-gray-500">{exam.date}</div>
                      </td>
                    )}

                    <td className="border p-2 font-semibold bg-white">
                      {exam.stream || exam.form}
                    </td>

                    {examSessions.map((session) => (
                      <td
                        key={session.id}
                        className="border p-2 text-center bg-white"
                      >
                        {exam[session.name] || exam[session.id] || "-"}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No exam timetable generated yet. Select target classes and click "Generate Exam Timetable".
          </div>
        )}

        {/* Footer & Signatures */}
        <div className="mt-12">
          <div className="mb-8">
            <strong>Prepared By:</strong>
            <div>HOD Exams: {hodExams}</div>
            <div className="mt-4">__________________________</div>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <div>Principal: {principalName}</div>
              <div>__________________________</div>
            </div>
          </div>

          <div className="mt-8 font-bold text-center">
            <div>EXAMS ARE COMPULSORY</div>
          </div>
        </div>
      </div>
    </div>
  );
}