export default function StudentTimetable({
  generated,
  streams,
  periods,
  schoolName,
  schoolLogo,
  currentTerm,
  currentYear,
  
}) {
  return (
    <div>

  
 
      <h1 className="text-2xl font-bold mb-4">
        Student Timetable
      </h1>

      {Object.keys(generated).length > 0 &&
        streams.map((stream) => (
          <div key={stream.id} className="mb-10">
            <h2 className="text-xl font-bold mb-2">{stream.name}</h2>

            <table className="w-full border border-collapse">
              <thead>
                <tr>
                  <th className="border p-2">Day</th>

                  {periods.map((period, i) => (
                    <th key={i} className="border p-2">
                      {period}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {Object.entries(generated[stream.name] || {}).map(
                  ([day, lessons]) => (
                    <tr key={day}>
                      <td className="border p-2 font-bold">
                        {day}
                      </td>

                      {lessons.map((lesson, index) => (
                        <td
                          key={index}
                          className="border p-2 text-center"
                        >
                          {lesson.subject || "-"}
                        </td>
                      ))}
                    </tr>
                  )
                )}
              </tbody>
            </table>

          
          </div>
        ))}
    </div>
  );
}