export default function TeacherTimetable({
  generated,
  streams,
  periods,
  teacherNames,
}) {
  return (
    <div>
      

    
     
      <h1 className="text-2xl font-bold mb-4">
        Teacher Timetables
      </h1>

      {teacherNames.map((teacher) => (
        <div key={teacher} className="mb-10">

          <h2 className="text-xl font-bold mb-2">
            {teacher.name}
          </h2>

          <table className="w-full border border-collapse">

            <thead>
              <tr>
                <th className="border p-2">Day</th>
                <th className="border p-2">Stream</th>

                {periods.map((period, i) => (
                  <th key={i} className="border p-2">
                    {period}
                  </th>
                ))}

              </tr>
            </thead>

            <tbody>

              {streams.map((stream) =>

                Object.entries(generated[stream.name] || {}).map(([day, lessons]) => (

                  <tr key={`${teacher.id}-${stream.id}-${day}`}>

                    <td className="border p-2">{day}</td>

                    <td className="border p-2">{stream.name}</td>

                    {lessons.map((lesson, index) => {

                      const text =
                        `${lesson.subject || ""} ${lesson.teacher || ""}`;

                      return (
                        <td
                          key={index}
                          className="border p-2 text-center"
                        >
                          {lesson.teacher === teacher.name
                            ? lesson.subject
                            : "-"}
                        </td>
                      );
                    })}

                  </tr>

                ))
              )}

            </tbody>

          </table>

          <div className="mt-12 text-center text-gray-500 text-sm">

  <hr className="mb-2" />

  <p className="font-semibold tracking-widest">

    ClassFlow

  </p>

</div>

        </div>
      ))}

    </div>
  );
}