import { useMemo, useState, useEffect } from "react";
import { generatePool } from "./scheduler";
import { generateTimetable } from "./scheduler/generateTimetable";
import StudentTimetable from "./components/StudentTimetable";
import TeacherTimetable from "./components/TeacherTimetable";
import { handleGenerateTimetables } from "./scheduler/handleGenerateTimetables";
import TimetableSettings from "./timetableEngine.js/TimetableSettings";
import SchoolInformation from "./pages/SchoolInformation";
import SubjectChoices from "./pages/SubjectChoices";
import Teachers from "./pages/Teachers";
import TeacherAssignment from "./pages/TeacherAssignment";
import TimetableGenerator from "./pages/TimetableGenerator";
import SchoolSettings from "./pages/SchoolSettings";
import ClassSetup from "./pages/ClassSetup";
import Streams from "./pages/Streams";
import Subjects from "./pages/Subjects";
import Periods from "./pages/Periods";
import TeacherRecords from "./pages/TeacherRecords";
import Activities from "./pages/activities";
import Statistics from "./pages/Statistics";
import ManageActivities from "./pages/ManageActivities";
import { validateData } from "./utils/validator";
import Preview from "./pages/Preview";
import ExamTimetable from "./pages/ExamTimetable";
import { generateAllTimetables } from "./utils/generateAllTimetables";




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
  const [examDuration, setExamDuration] = useState("");
  const [deleteStream, setDeleteStream] = useState("");
  const [section, setSection] = useState("");
  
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

const [selectedGrade, setSelectedGrade] = useState("");
const [selectedForms, setSelectedForms] = useState(["Grade 10", "Form 3", "Form 4"]);

const [selectedStream, setSelectedStream] = useState("");

const [lessonsPerDay, setLessonsPerDay] = useState("");

const [freeLessonMode, setFreeLessonMode] = useState("None");

const [reservedPeriods, setReservedPeriods] = useState([]);

  const [years, setYears] = useState(() => {
  return JSON.parse(localStorage.getItem("years")) || [];
  });
  const [activityTime, setActivityTime] = useState("");
  const [activityStreams, setActivityStreams] = useState("");
 
  const [singleSubject, setSingleSubject] = useState("");

  // Academic Sessions
const [sessions, setSessions] = useState(() => {
  return JSON.parse(localStorage.getItem("sessions")) || [];
});
const [toggleBlockedClass, setToggleBlockedClass] = useState("");
const [editingSession, setEditingSession] = useState(null);
const [searchSession, setSearchSession] = useState("");
const [newSession, setNewSession] = useState("");

const [principalName, setPrincipalName] = useState(
  localStorage.getItem("principalName") || ""
);


const [preparedBy, setPreparedBy] = useState(
  localStorage.getItem("preparedBy") || ""
);
const [subjectChoices, setSubjectChoices] = useState(() => {

    const saved = localStorage.getItem("subjectChoices");

    return saved ? JSON.parse(saved) : [];

});
const [preparedByTitle, setPreparedByTitle] = useState(
  localStorage.getItem("preparedByTitle") || ""
);

const [newGrade, setNewGrade] = useState("");
const [selectedSession, setSelectedSession] = useState("");

  const [newYear, setNewYear] = useState("");
  const [subjects, setSubjects] = useState(
    JSON.parse(localStorage.getItem("subjects")) || []
);



const [weeklyLessons, setWeeklyLessons] = useState(5);

const [isCompulsory, setIsCompulsory] = useState(false);

const [isGrouped, setIsGrouped] = useState(false);

const [isDoubleLesson, setIsDoubleLesson] = useState(false);

  const [newTeacher, setNewTeacher] = useState("");
  const [teacherLoad, setTeacherLoad] = useState("");
  const [teacherClass, setTeacherClass] = useState("");
  const [teacherDoubles, setTeacherDoubles] = useState("");
  const [teacherNames, setTeacherNames] = useState(
    JSON.parse(localStorage.getItem("teacherNames")) || []
  );
  const [teacherSubjects, setTeacherSubjects] = useState(
    JSON.parse(localStorage.getItem("teacherSubjects")) || []
  );
  const [teachers, setTeachers] = useState("");
  const [teacher, setTeacher] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [assignedLoad, setAssignedLoad] = useState("");
  const [assignedDoubles, setAssignedDoubles] = useState("");
  const [newTeacherName, setNewTeacherName] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  
  const [sessionName, setSessionName] = useState("");
  const [sessionTime, setSessionTime] = useState("");
  const [session, setSession] = useState("");
  const [exam, setExam] = useState("");
  const [periods, setPeriods] = useState(
    JSON.parse(localStorage.getItem("periods")) || []
  );
  const [blockedPeriods, setBlockedPeriods] = useState([]);
  const [subjectGroups, setSubjectGroups] = useState(
    JSON.parse(localStorage.getItem("subjectGroups")) 
    || []
  );
  const [daysGrouped, setDaysGrouped] = ("");
  const [subjectA, setSubjectA] = useState("");
  const [subjectB, setSubjectB] = useState("");
  const [subjectC, setSubjectC] = useState("");
  const [newGroup, setNewGroup] = useState("");
 const [grades, setGrades] = useState(() => {

    return JSON.parse(localStorage.getItem("grades")) || [];

});

const [streams, setStreams] = useState(() => {

    return JSON.parse(localStorage.getItem("streams")) || [];

});

const [classSettings, setClassSettings] = useState(() => {

    return JSON.parse(localStorage.getItem("classSettings")) || [];

});

const [activities, setActivities] = useState(() => {

    return JSON.parse(localStorage.getItem("activities")) || [];

});

const [optional1, setOptional1] = useState("");
const [optional2, setOptional2] = useState("");
const [optional3, setOptional3] = useState("");
  const [assignment, setAssignment] = useState("");
  const [lessonCount, setLessonCount] = useState("");
  const [selectedBlockedClasses, setSelectedBlockedClasses] = useState("");
  const [compulsorySubjects, setCompulsorySubjects] = useState([]);
  const [subject, setSubject] = useState("");
  const [maxPeriods, setMaxPeriods] = useState("");
  const [className, setClassName] = useState("");
  const [classLessons, setClassLessons] = useState("");
  const [generatedTeachers, setGeneratedTeachers] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [scheduledActivities, setScheduledActivities] = useState(
    JSON.parse(localStorage.getItem("scheduledActivities")) ||
    []
  );
  const [currentView, setCurrentView] = useState("");
  const [activityName, setActivityName] = useState("");
  const [activityDay, setActivityDay] = useState("");
  const [activityPeriod, setActivityPeriod] = useState("");
  const [newActivity, setNewActivity] = useState("");
  const [examSessions, setExamSessions] = useState(
    JSON.parse(localStorage.getItem("examSessions")) || 
    []
  );
  const [classSubjectLoad, setClassSubjectLoad] = useState( 
    JSON.parse(localStorage.getItem("classSubjectLoad")) || {}
  );

  useEffect(() => {

  const savedLoads = JSON.parse(
    localStorage.getItem("classSubjectLoad")
  );

  if (savedLoads) {
    setClassSubjectLoad(savedLoads);
  }

  const savedTeachers = JSON.parse(
    localStorage.getItem("teacherSubjects")
  );

  if (savedTeachers) {
    setTeacherSubjects(savedTeachers);
  }

}, []);

  useEffect(() => {
    localStorage.setItem(
      "teacherSubjects",
      JSON.stringify(teacherSubjects)
    );
  }, [teacherSubjects]);
  const [subjectPoolData, setSubjectPoolData] = useState("");
  
  
  const [selectedStreams, setSelectedStreams] = useState([]);
  const [blockedPeriod, setBlockedPeriod] = useState([]);
  const [blockedActivity, setBlockedActivity] = useState("");
  const [selectedPeriod, setSelectedperiod] = useState([]);

  const toggleStream = (stream) => {
    setSelectedStreams((prev) => 
      prev.includes(stream)
        ? prev.filter((s) => s !== stream)
        : [...prev, stream]
    );
  };
  const [optionalGroups, setOptionalGroups] = useState([
    [""]
]);
  const [generated, setGenerated] = useState({});

  useEffect(() => {
    const saved =
    JSON.parse(
      localStorage.getItem("schoolSettings")
    );

    if (!saved) return;

    setSchoolName(saved.schoolName || "");
    setSchoolLogo(saved.schoolLogo || "");
    setCurrentTerm(saved.currentTerm || "");
    setCurrentYear(saved.currentYear || "");
    setPrincipalName(saved.principalName || "");
    setHodExams(saved.hodExams || "");
    localStorage.setItem("principalName", principalName);
localStorage.setItem("preparedBy", preparedBy);
localStorage.setItem("preparedByTitle", preparedByTitle);
  }, []);

  const totalTeachers = teacherNames.length;
  const totalSubjects = subjects.length;
  const totalStreams = streams.length;
  const totalPeriods = periods.length;

  const [page, setPage] = useState("dashboard");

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

useEffect(() => {

    localStorage.setItem(

        "subjectChoices",

        JSON.stringify(subjectChoices)

    );

}, [subjectChoices]);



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
      "subject",
      JSON.stringify(subject)
    );
  }, [subject]);
 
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

  const handleGenerate = () => {
  const result = {};
  const targetDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  streams.forEach((streamName) => {
    const streamRows = [];
    const loadArray = classSubjectLoad?.[streamName] || []; 
    const poolArray = subjectPoolData?.[streamName] || [];

    targetDays.forEach((dayName, dayIndex) => {
      const rowItem = { stream: streamName, day: dayName };

      examSessions.forEach((session, sessionIdx) => {
        const globalDataIndex = (examSessions.length * dayIndex) + sessionIdx;
        const teacherLoadValue = loadArray[globalDataIndex];
        const sharedPoolValue = poolArray[globalDataIndex];

        if (teacherLoadValue && teacherLoadValue.trim() !== "") {
          rowItem[session.name] = teacherLoadValue;
        } else if (sharedPoolValue && sharedPoolValue.trim() !== "") {
          rowItem[session.name] = sharedPoolValue;
        } else {
          rowItem[session.name] = "-";
        }
      });
      streamRows.push(rowItem);
    });

    result[streamName] = streamRows;
  });

  setGenerated(result);
  localStorage.setItem("generatedTimetable", JSON.stringify(result));
};

useEffect(() => {

    localStorage.setItem(

        "grades",

        JSON.stringify(grades)

    );

}, [grades]);

useEffect(() => {

    localStorage.setItem(

        "streams",

        JSON.stringify(streams)

    );

}, [streams]);

useEffect(() => {

    localStorage.setItem(

        "classSettings",

        JSON.stringify(classSettings)

    );

}, [classSettings]);

useEffect(() => {

    localStorage.setItem(

        "activities",

        JSON.stringify(activities)

    );

}, [activities]);
  


  /* =========================
     SUBJECT CHOICE
  ========================= */

  const [selectedSubjects, setSelectedSubjects] = useState([]);
  

  /* =========================
     ADD FUNCTIONS
  ========================= */

  function goBack(){
  setSection("");
  setPage("dashboard");
}


function addActivity() {

    if (
        !activityName ||
        !activityPeriod ||
        activityStreams.length === 0
    ) {
        alert("Complete all fields.");
        return;
    }

    const updated = [
        ...activities,
        {
            id: Date.now(),
            name: activityName,
            day: activityDay,
            period: activityPeriod,
            streams: [...activityStreams]
        }
    ];

    
  
    localStorage.setItem(
        "activities",
        JSON.stringify(updated)
    );

    setActivityName("");
    setActivityPeriod("");
    setActivityStreams([]);

}

function deleteActivity(id){

    const updated = activities.filter(
        activity => activity.id !== id
    );

    setActivities(updated);

    localStorage.setItem(
        "activities",
        JSON.stringify(updated)
    );

}

  function addSubjectGroup() {

    if (selectedStreams.length === 0) {
        alert("Select at least one stream.");
        return;
    }

    if (!subjectA || !subjectB) {
        alert("Select the grouped subjects.");
        return;
    }

    const updated = { ...classSubjectLoad };

    selectedStreams.forEach(stream => {

        if (!updated[stream]) {
            updated[stream] = [];
        }

        updated[stream].push({
            type: "group",
            subjects: [subjectA, subjectB, subjectC].filter(Boolean)
        });

    });

    setClassSubjectLoad(updated);

    localStorage.setItem(
        "classSubjectLoad",
        JSON.stringify(updated)
    );

    setSubjectA("");
    setSubjectB("");
    setSubjectC("");

}

  function addSingleSubject() {

  if (!singleSubject) {
    alert("Please select a subject.");
    return;
  }

  if (selectedStreams.length === 0) {
    alert("Please select at least one stream.");
    return;
  }

  const updated = { ...classSubjectLoad };

  selectedStreams.forEach((stream) => {

    if (!updated[stream]) {
      updated[stream] = [];
    }

    // Prevent duplicates
    const exists = updated[stream].some(item => {

    if (item.type === "single")
        return item.subject === singleSubject;

    if (item.type === "group")
        return item.subjects.includes(singleSubject);

    return false;

});

    if (!exists) {
      updated[stream].push({
    type: "single",
    subject: singleSubject
});
    }

  });

  setClassSubjectLoad(updated);

  localStorage.setItem(
    "classSubjectLoad",
    JSON.stringify(updated)
  );

  setSingleSubject("");

}

  function addSession() {

  const session = newSession.trim();

  if (!session) {
    alert("Enter Academic Session.");
    return;
  }

  if (
    sessions.some(
      s => s.name.toLowerCase() === session.toLowerCase()
    )
  ) {
    alert("Session already exists.");
    return;
  }

  const updated = [
    ...sessions,
    {
      id: Date.now(),
      name: session
    }
  ];

  saveSessions(updated);

  setNewSession("");

}

function saveSessions(data) {
  setSessions(data);
  localStorage.setItem("sessions", JSON.stringify(data));
}

  function updateSession(id) {

  const session = newSession.trim();

  if (!session) {
    alert("Enter Academic Session.");
    return;
  }

  const updated = sessions.map(item =>
    item.id === id
      ? { ...item, name: session }
      : item
  );

  saveSessions(updated);

  setEditingSession(null);
  setNewSession("");

};

  function deleteSession(id) {

  if (!window.confirm("Delete this session?"))
    return;

  saveSessions(
    sessions.filter(
      s => s.id !== id
    )
  );

};

  

  

  function addYear() {

  if (!newYear.trim()) {
    alert("Enter Academic Year");
    return;
  }

  if (years.includes(newYear.trim())) {
    alert("Year already exists.");
    return;
  }

  const updated = [...years, newYear.trim()];

  setYears(updated);

  localStorage.setItem(
    "years",
    JSON.stringify(updated)
  );

  setNewYear("");

}

  function deleteYear(year) {

  const updated = years.filter(y => y !== year);

  setYears(updated);

  localStorage.setItem(
    "years",
    JSON.stringify(updated)
  );

}


  function saveSettings() {

    const settings = {
      schoolName,
      schoolLogo,
      currentTerm,
      currentYear,
      principalName,
      hodExams,
      classSettings,
      blockedPeriod,
      scheduledActivities
    };
    
    localStorage.setItem(
      "schoolSettings",
      JSON.stringify(settings)
    );
      
    alert("Settings Saved");
  }

  function saveActivity() {

    const updated = [
      ...scheduledActivities,
      {
        id: Date.now(),
        name: activityName,
        day: activityDay,
        period: activityPeriod
      }
    ];

    setScheduledActivities(updated);

    localStorage.setItem(
      "scheduledActivities",
      JSON.stringify(updated)
    );

    setActivityName("");
    setActivityDay("");
    setActivityPeriod("");
  }

  function deleteScheduledActivity(id) {

    const updated =
      scheduledActivities.filter(
        a => a.id !== id
      );

    setScheduledActivities(updated);

    localStorage.setItem(
      "scheduledActivities",
      JSON.stringify(updated)
    );
  }

  function addExamSession() {
    const updated = [
      ...examSessions,
      {
        id: Date.now(),
        name: "",
        start: "",
        end: "",
      },
    ];

    setExamSessions(updated);
  }

  function addStream() {
    if (!newStream.trim()) return;

    const stream = {
        id: Date.now(),
        name: newStream.trim()
    };

    const updated = [...streams, stream];

    setStreams(updated);

    localStorage.setItem(
        "streams",
        JSON.stringify(updated)
    );

    setNewStream("");
}

function deleteSubject(index) {

  const updatedSubjects = subjects.filter(
    (_, i) => i !== index
  );

  setSubjects(updatedSubjects);

  localStorage.setItem(
    "subjects",
    JSON.stringify(updatedSubjects)
  );

}


  function addTeacher() {

    if (!newTeacher.trim()) return;

    const exists = teacherNames.some(
        teacher =>
            teacher.name.toLowerCase() ===
            newTeacher.trim().toLowerCase()
    );

    if (exists) {
        alert("Teacher already exists.");
        return;
    }

    const updated = [

        ...teacherNames,

        {
            id: Date.now(),
            name: newTeacher.trim()
        }

    ];

    setTeacherNames(updated);

    localStorage.setItem(
        "teacherNames",
        JSON.stringify(updated)
    );

    setNewTeacher("");

}
  
  function addGrade() {

  if (!selectedSession) {
    alert("Select Academic Session");
    return;
  }

  if (!newGrade.trim()) {
    alert("Enter Grade/Form");
    return;
  }

  const record = {
    id: Date.now(),
    session: selectedSession,
    name: newGrade.trim()
  };

  const updated = [...grades, record];

  setGrades(updated);

  localStorage.setItem(
    "grades",
    JSON.stringify(updated)
  );

  setNewGrade("");

}

  function deleteGrade(id) {

  const updated = grades.filter(
    g => g.id !== id
  );

  setGrades(updated);

  localStorage.setItem(
    "grades",
    JSON.stringify(updated)
  );

}

  function addPeriod() {
    if (!newPeriod) return;

    setPeriods([...periods, newPeriod]);
    setNewPeriod("");
  }

  function deleteActivityType(id) {
    const updated =  activities.filter(
      (activity) => activity.id !== id
    );

    setActivities(updated);

    localStorage.setItem(
      "activities",
      JSON.stringify(updated)
    );
  }

// ==========================
// SAVE
// ==========================

const saveClassSetup = () => {

    if (!selectedGrade) {
        alert("Select a grade.");
        return;
    }

    if (selectedStreams.length === 0) {
        alert("Select at least one stream.");
        return;
    }

    const newItems = selectedStreams.map(stream => ({
        id: Date.now() + Math.random(),
        grade: selectedGrade,
        stream,
        lessons: lessonsPerDay,
        freeMode: freeLessonMode,
        reserved: [...reservedPeriods]
    }));

    setClassSettings(prev => [...prev, ...newItems]);

    setSelectedStreams([]);
    setreservedPeriods([]);
    setLessonsPerDay(10);
    setFreeLessonMode("None");

};
  /* =========================
     SUBJECT CHOICE
  ========================= */

 function saveChosenSubjects() {

 

  if (!selectedStream) return;

  const finalSubjects = [
    ...new Set([
      ...compulsorySubjects,
      ...selectedSubjects,
      ...(classSubjectLoad[selectedStream] || [])
    ])
  ];

  const updated = {
    ...classSubjectLoad,
    [selectedStream]: finalSubjects
  };

  console.log(
    "SAVING LOAD",
    selectedStream,
    finalSubjects
  );

  console.log("UPDATED CLASS LOAD");
  console.log(updated);

  setClassSubjectLoad(updated);

  localStorage.setItem(
    "classSubjectLoad",
    JSON.stringify(updated)
  );
  }
      
  function savedAssignment() {

  if (
    !selectedTeacher ||
    !selectedSubject ||
    selectedStreams.length === 0
  ) {
    alert("Complete all fields");
    return;
  }

  const newRecord = {
    recordId: crypto.randomUUID(),
    teacher: selectedTeacher,
    subject: selectedSubject,
    streams: [...selectedStreams],
    lessons: assignedLoad,
    doubles: assignedDoubles,
  };

  const updated = [
    ...teacherSubjects,
    newRecord
  ];

  setTeacherSubjects(updated);

  localStorage.setItem(
    "teacherSubjects",
    JSON.stringify(updated)
  );

  setSelectedTeacher("");
  setSelectedSubject("");
  setAssignedLoad("");
  setAssignedDoubles("");
  setSelectedStreams([]);
}

  function addSubject() {

    if (!newSubject.trim()) return;

    const subject = {

        id: Date.now(),

        name: newSubject.trim().toUpperCase(),

        weeklyLessons,

        compulsory: isCompulsory,

        grouped: isGrouped,

        doubleLesson: isDoubleLesson

    };

    const updated = [...subjects, subject];

    setSubjects(updated);

    localStorage.setItem(
        "subjects",
        JSON.stringify(updated)
    );

    setNewSubject("");
    setWeeklyLessons(5);
    setIsCompulsory(false);
    setIsGrouped(false);
    setIsDoubleLesson(false);

}

  function deleteSubjectGroup(stream, index) {

    const updated = {

        ...classSubjectLoad,

        [stream]: classSubjectLoad[stream].filter(
            (_, i) => i !== index
        )

    };

    setClassSubjectLoad(updated);

    localStorage.setItem(
        "classSubjectLoad",
        JSON.stringify(updated)
    );

}

  function saveBlockedPeriod() {

    const updated = [
      ...blockedPeriods,
      {
        id: Date.now(),
        period: blockedPeriod,
        activity: blockedActivity,
        classes: selectedBlockedClasses
      }
    ];

    setBlockedPeriods(updated);
    
    localStorage.setItem(
      "blockedPeriods",
      JSON.stringify(updated)
    );
  }

  /* =========================
     GENERATE TIMETABLE
  ========================= */
function handleGenerateTimetablesOLD() {

  alert("Function reached");


  if (streams.length === 0) {
    alert("Please add streams first.");
    return;
  }

  if (periods.length === 0) {
    alert("Please add periods first.");
    return;
  }

  if (teacherSubjects.length === 0) {
    alert("Please assign teachers first.");
    return;
  }

  if (Object.keys(classSubjectLoad).length === 0) {
    alert("Please save subject choices first.");
    return;
  }

  const generatedTables = {};

  streams.forEach((stream) => {

    const timetable = generateTimetableOld(stream);

    generatedTables[stream] = timetable;

  });

  setGenerated(generatedTables);
console.log(generatedTables);
  localStorage.setItem(
    "generatedTimetable",
    JSON.stringify(generatedTables)
  );

  alert("Timetables generated successfully.");

}

function onGenerateClick() {

  if (!streams.length) {
    alert("Please add streams first.");
    return;
  }

  if (!periods.length) {
    alert("Please configure the school periods first.");
    return;
  }

  if (!teacherSubjects.length) {
    alert("Please assign teachers first.");
    return;
  }

  if (!Object.keys(classSubjectLoad).length) {
    alert("Please save subject choices first.");
    return;
  }

  try {

    console.log("Teacher Subjects:", teacherSubjects);
    console.log("Class Subject Load:", classSubjectLoad);

    const tables = generateAllTimetables(

        streams,
        classSubjectLoad,
        teacherSubjects,
        periods,
        days,
        scheduledActivities,
        blockedPeriods

    );

    console.log("Generated:", tables);

    setGenerated(tables);

    localStorage.setItem(
        "generatedTimetable",
        JSON.stringify(tables)
    );

    alert("Timetables generated successfully.");

} catch (error) {

    console.error(error);

    alert("An error occurred while generating timetables.");

}

}

function deleteAssignment(recordId) {

    const updated = teacherSubjects.filter(
        assignment => assignment.recordId !== recordId
    );

    setTeacherSubjects(updated);

    localStorage.setItem(
        "teacherSubjects",
        JSON.stringify(updated)
    );

}

function handleGenerateTimetable() {
  const result = generateTimetable({
    streams,
    activities,
    subjects,
    subjectChoices,
    teacherSubjects
});

console.log(result);
}

 function generateTimetable(stream) {

    console.log("Generating timetable:", stream);

   

const result = validateData({

    streams,

    subjects,

    subjectChoices,

    teacherSubjects,

    activities

});

console.log(result);

if (!result.valid) {

    alert(result.errors.join("\n"));

    return;

}

console.log("Validation Passed");

    const load = classSubjectLoad[stream] || [];

    if (load.length === 0) {
        return {};
    }

    // Create empty timetable
    const timetable = {};

    days.forEach(day => {
        timetable[day] = [];
    });

    // Keeps track of where every teacher is teaching
    const teacherSchedule = {};

    // Keeps track of how many lessons each subject has received
    const subjectCount = {};

    // Subject pool
    // Build lesson pool
const subjectPool = [];

load.forEach(item => {

    // -----------------------
    // SINGLE SUBJECT
    // -----------------------
    if (typeof item === "string") {

        const assignment = teacherSubjects.find(
            t =>
                t.subject === item &&
                t.streams.includes(stream)
        );

        if (!assignment) return;

        const lessons = Number(assignment.lessons || 0);
        const doubles = Number(assignment.doubles || 0);

        for (let i = 0; i < lessons; i++) {

            subjectPool.push({

                subject: item,
                teacher: assignment.teacher,

                double: i < doubles,

                placed: false

            });

        }

    }

    // -----------------------
    // GROUP SUBJECT
    // -----------------------
    else if (item.type === "group") {

        const subjectName = item.subjects.join("/");

        const teachers = [];

        let lessons = 0;
        let doubles = 0;

        item.subjects.forEach(sub => {

            const assignment = teacherSubjects.find(
                t =>
                    t.subject === sub &&
                    t.streams.includes(stream)
            );

            if (!assignment) return;

            teachers.push(assignment.teacher);

            lessons = Math.max(
                lessons,
                Number(assignment.lessons || 0)
            );

            doubles = Math.max(
                doubles,
                Number(assignment.doubles || 0)
            );

        });

        for (let i = 0; i < lessons; i++) {

            subjectPool.push({

                subject: subjectName,

                teacher: teachers.join("/"),

                double: i < doubles,

                placed: false

            });

        }

    }

});

// Shuffle lesson pool
subjectPool.sort(() => Math.random() - 0.5);

// Schedule lessons
days.forEach(day => {

    const dailySubjects = {};

    for (let p = 0; p < periods.length; p++) {

        const currentPeriod = periods[p];

        // --------------------
        // BLOCKED PERIODS
        // --------------------
        const blocked = blockedPeriods.find(b =>
            b.period === currentPeriod &&
            b.classes.includes(stream)
        );

        if (blocked) {

            timetable[day].push({
                subject: blocked.activity,
                teacher: ""
            });

            continue;

        }

        // --------------------
        // ACTIVITIES
        // --------------------
        const activity = scheduledActivities.find(a =>
            a.day === day &&
            a.period === currentPeriod
        );

        if (activity) {

            timetable[day].push({
                subject: activity.name,
                teacher: ""
            });

            continue;

        }

        // --------------------
        // FIND NEXT AVAILABLE LESSON
        // --------------------

        let lesson = null;

        for (const item of subjectPool) {

            if (item.placed)
                continue;

            // Prevent same subject too many times in one day
            if ((dailySubjects[item.subject] || 0) >= 2)
                continue;

            // Teacher clash
            if (
                teacherSchedule[item.teacher]?.[day]?.includes(p)
            )
                continue;

            lesson = item;
            break;
        }

        // --------------------
        // EMPTY SLOT
        // --------------------

        if (!lesson) {

            timetable[day].push({
                subject: "",
                teacher: ""
            });

            continue;
        }

        lesson.placed = true;

        timetable[day].push({

            subject: lesson.subject,
            teacher: lesson.teacher

        });

        dailySubjects[lesson.subject] =
            (dailySubjects[lesson.subject] || 0) + 1;

        if (!teacherSchedule[lesson.teacher])
            teacherSchedule[lesson.teacher] = {};

        if (!teacherSchedule[lesson.teacher][day])
            teacherSchedule[lesson.teacher][day] = [];

        teacherSchedule[lesson.teacher][day].push(p);

        // --------------------
        // DOUBLE LESSON
        // --------------------

        if (
            lesson.double &&
            p + 1 < periods.length
        ) {

            timetable[day].push({

                subject: lesson.subject,
                teacher: lesson.teacher

            });

            teacherSchedule[lesson.teacher][day].push(p + 1);

            dailySubjects[lesson.subject]++;

            p++;
        }

    }

});

return timetable;
 }


  /* =========================
     GENERATED TIMETABLES
  ========================= */
  
  const [generatedExams,setGeneratedExams] = useState([]);
  

  /* =========================
     EXAM TIMETABLE
  ========================= */

  function generateExamSchedule() {

const exams = [];

streams.forEach(stream => {


const load = classSubjectLoad[stream] || [];

console.log("LOAD:", load);

let subjectPool = [];

load.forEach(subject => {

  const assignments =
    teacherSubjects.filter(
      a =>
        a.streams?.includes(stream) &&
        (
          a.subject === subject ||
          subject
            .split("/")
            .includes(a.subject)
        )
    );

  let lessons = 1;

  if (assignments.length > 0) {
    lessons = Math.max(
      ...assignments.map(
        a => Number(a.lessons || 1)
      )
    );
  }

  for (let i = 0; i < lessons; i++) {
    subjectPool.push(subject);
  }

});

console.log("POOL:", subjectPool);
});

return exams;
}

  function printExamTimetable() {

  const printContents =
    document.getElementById(
      "examPrintArea"
    ).innerHTML;

  const win = window.open(
    "",
    "",
    "width=1200,height=800"
  );

  win.document.write(`
    <html>
      <head>
        <title>Exam Timetable</title>
      </head>
      <body>
        ${printContents}
      </body>
    </html>
  `);

  win.document.close();

  win.print();
}

  

  /* =========================
     RETURN
  ========================= */

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200">
      

  {/* HEADER */}

  <div className="bg-blue-800 text-white text-center py-10">

    <h1 className="text-6xl font-bold text-white-900">
      GRIDEDU
    </h1>

    <p className="text-xl text-white-700">
      School Timetable System
    </p>

  </div>


  {/* DASHBOARD */}

  
<div className="flex min-h-[calc(100vh-160px)]">

  {/* LEFT SIDEBAR */}

  <div className="w-72 bg-blue-900 text-white p-5 shadow-xl">

    {/* Settings */}

    <button
      onClick={() => setOpenMenu(openMenu === "settings" ? "" : "settings")}
      className="w-full text-left p-3 rounded-lg hover:bg-blue-700 font-semibold"
    >
      ⚙ Settings
    </button>

    {openMenu === "settings" && (
      <div className="ml-5 space-y-2">

        <button onClick={() => setPage("schoolSettings")} className="block hover:text-blue-200">
          School Settings
        </button>

        <button onClick={() => setPage("preview")} className="block hover:text-blue-200">
          Preview
        </button>

        <button onClick={() => setPage("activities")} className="block hover:text-blue-200">
          Activities
        </button>

        <button onClick={() => setPage("classSetup")} className="block hover:text-blue-200">
          Class Setup
        </button>

      </div>
    )}

    {/* Academic */}

    <button
      onClick={() => setOpenMenu(openMenu === "academic" ? "" : "academic")}
      className="w-full text-left p-3 rounded-lg hover:bg-blue-700 font-semibold mt-4"
    >
      📚 Academic
    </button>

    {openMenu === "academic" && (
      <div className="mt-2 pl-8 space-y-2">

        <button
className="block text-left w-full"
onClick={()=>setPage("periods")}
>
Periods
</button>

<button
className="block text-left w-full"
onClick={()=>setPage("subjects")}
>
Subjects
</button>

<button
className="block text-left w-full"
onClick={()=>setPage("teachers")}
>
Teachers
</button>



        <button onClick={() => setPage("assignments")}>Teacher Assignment</button>

        <button onClick={() => setPage("choices")}>Subject Choices</button>


</div>
    )}

    {/* Timetable */}

    <button
      onClick={() => setOpenMenu(openMenu === "timetable" ? "" : "timetable")}
      className="w-full text-left p-3 rounded-lg hover:bg-blue-700 font-semibold mt-4"
    >
      📋 Timetable
    </button>

    {openMenu === "timetable" && (
      <div className="ml-5 space-y-2">

        <button
    onClick={onGenerateClick}
    className="bg-blue-600 text-white p-4 rounded-xl"
>
    ⚙️ Generate Timetable
</button>

        <button onClick={() => setPage("teacherTimetable")}>Teacher Timetable</button>

        <button onClick={() => setPage("studentTimetable")}>Student Timetable</button>

        <button onClick={() => setPage("blockTimetable")}>Block Timetable</button>

      </div>
    )}

    {/* Exams */}

    <button
      onClick={() => setOpenMenu(openMenu === "exams" ? "" : "exams")}
      className="w-full text-left p-3 rounded-lg hover:bg-blue-700 font-semibold mt-4"
    >
      📝 Examinations
    </button>

    {openMenu === "exams" && (
      <div className="ml-5 space-y-2">

        <button
className="block text-left w-full"
onClick={()=>setPage("examTimetable")}
>
Exams
</button>

<button
className="block text-left w-full"
onClick={()=>setPage("studentExamTimetable")}
>
Student Exam Timetable
</button>

      </div>
    )}

    {/* Reports */}

    <button
      onClick={() => setOpenMenu(openMenu === "reports" ? "" : "reports")}
      className="w-full text-left p-3 rounded-lg hover:bg-blue-700 font-semibold mt-4"
    >
      📊 Reports
    </button>

    {openMenu === "reports" && (
      <div className="ml-5 pl-8 space-y-2">

        <button 
          className="block text-left w-full"
          onClick={() => setPage("teacherRecords")}>
          Teacher Records
        </button>

        <button 
        className="block text-left w-full"
        onClick={() => setPage("statistics")}>
          Statistics
        </button>

      </div>
    )}

  </div>

  {/* RIGHT CONTENT */}

  <div className="flex-1 p-6">

    <div className="flex-1 p-6 bg-blue-50 overflow-auto">

    {page === "schoolSettings" && (
        <SchoolSettings
            schoolName={schoolName}
            setSchoolName={setSchoolName}
            schoolLogo={schoolLogo}
            setSchoolLogo={setSchoolLogo}
            currentTerm={currentTerm}
            setCurrentTerm={setCurrentTerm}
            currentYear={currentYear}
            setCurrentYear={setCurrentYear}
            saveSettings={saveSettings}
        />
    )}

    {page === "preview" && (
        <Preview
            schoolLogo={schoolLogo}
            schoolName={schoolName}
        />
    )}

    {page === "activities" && (

<Activities

    streams={streams}
    periods={periods}

    activities={activities}

    activityName={activityName}
    setActivityName={setActivityName}

    activityDay={activityDay}
    setActivityDay={setActivityDay}

    activityPeriod={activityPeriod}
    setActivityPeriod={setActivityPeriod}

    setActivities={setActivities}

    activityStreams={activityStreams}

    toggleStream={toggleStream}

    addActivity={addActivity}

    deleteActivity={deleteActivity}

/>

)}

    {page === "classSetup" && (
        <ClassSetup
    grades={grades}
    streams={streams}
    setStreams={setStreams}

    selectedGrade={selectedGrade}
    setSelectedGrade={setSelectedGrade}

    selectedStreams={selectedStreams}
    setSelectedStreams={setSelectedStreams}

    lessonsPerDay={lessonsPerDay}
    setLessonsPerDay={setLessonsPerDay}

    freeLessonMode={freeLessonMode}
    setFreeLessonMode={setFreeLessonMode}

    periods={periods}

    reservedPeriods={reservedPeriods}
    setReservedPeriods={setReservedPeriods}

    classSettings={classSettings}
    setClassSettings={setClassSettings}
/>
    )}

    {page === "subjects" && (
        <Subjects
            subjects={subjects}
            newSubject={newSubject}
            setNewSubject={setNewSubject}
            addSubject={addSubject}
            deleteSubject={deleteSubject}
        />
    )}

    {page === "teachers" && (
        <Teachers
            teacherNames={teacherNames}
            setTeacherNames={setTeacherNames}
            newTeacher={newTeacher}
            setNewTeacher={setNewTeacher}
        />
    )}

    {page === "periods" && (
        <Periods
            periods={periods}
            newPeriod={newPeriod}
            setNewPeriod={setNewPeriod}
            addPeriod={addPeriod}
            setPeriods={setPeriods}
        />
    )}

    {/* TEACHER ASSIGNMETS */}

      {page === "assignments" && (
        <TeacherAssignment

teacherNames={teacherNames}
subjects={subjects}
streams={streams}
subjectChoices={subjectChoices}

selectedTeacher={selectedTeacher}
setSelectedTeacher={setSelectedTeacher}

selectedSubject={selectedSubject}
setSelectedSubject={setSelectedSubject}

selectedStreams={selectedStreams}
toggleStream={toggleStream}

assignedLoad={assignedLoad}
setAssignedLoad={setAssignedLoad}

assignedDoubles={assignedDoubles}
setAssignedDoubles={setAssignedDoubles}

savedAssignment={savedAssignment}

teacherSubjects={teacherSubjects}

deleteAssignment={deleteAssignment}

/>
      )}

      {page === "teacherRecords" && (

<TeacherRecords

    teacherNames={teacherNames}
    teacherSubjects={teacherSubjects}
    deleteAssignment={deleteAssignment}

/>

)}

{page === "choices" && (
        
<SubjectChoices

    grades={grades}

    streams={streams}

    subjects={subjects}

    subjectChoices={subjectChoices}

    setSubjectChoices={setSubjectChoices}

    selectedStreams={selectedStreams}
    toggleStream={toggleStream}

    subjectA={subjectA}
    setSubjectA={setSubjectA}

    classSettings={classSettings}

    subjectB={subjectB}
    setSubjectB={setSubjectB}

    subjectC={subjectC}
    setSubjectC={setSubjectC}

    singleSubject={singleSubject}
    setSingleSubject={setSingleSubject}

    addSubjectGroup={addSubjectGroup}
    addSingleSubject={addSingleSubject}

    classSubjectLoad={classSubjectLoad}
    setClassSubjectLoad={setClassSubjectLoad}

    deleteSubjectGroup={deleteSubjectGroup}
/>

)}

<div id="studentPrintArea">

      {page === "studentTimetable" && (
  <StudentTimetable
    generated={generated}
    streams={streams}
    periods={periods}
    schoolName={schoolName}
    schoolLogo={schoolLogo}
    currentTerm={currentTerm}
    currentYear={currentYear}
  />

  
)}

      </div>

      <div id="teacherPrintArea">

      {page === "teacherTimetable" && (

<TeacherTimetable
    generated={generated}
    streams={streams}
    periods={periods}
    teacherNames={teacherNames}
/>

)}

{page==="examTimetable"&&(

<ExamTimetable

examType={examType}

setExamType={setExamType}

currentTerm={currentTerm}

setCurrentTerm={setCurrentTerm}

examStartDate={examStartDate}

setExamStartDate={setExamStartDate}

examEndDate={examEndDate}

setExamEndDate={setExamEndDate}

sessionName={sessionName}

setSessionName={setSessionName}

sessionTime={sessionTime}

setSessionTime={setSessionTime}

examSessions={examSessions}

setExamSessions={setExamSessions}

generateExamSchedule={generateExamSchedule}

generatedExams={generatedExams}

setGeneratedExams={setGeneratedExams}

printExamTimetable={printExamTimetable}

schoolLogo={schoolLogo}

schoolName={schoolName}

currentYear={currentYear}

principalName={principalName}

hodExams={hodExams}

/>

)}

{/*STATISTICS */}

      {page==="statistics" && (

<Statistics

teacherNames={teacherNames}

teacherSubjects={teacherSubjects}

streams={streams}

subjects={subjects}

/>

)}

      </div>

</div>


  </div>

  

</div>





        
        
          
     

     {page === "timetableSetup" && (

        <TimetableSettings />

      )}
     
      
     
      

      {/* TIMETABLE */}

      <div id="printArea">

      {page === "timetable" && (

        <div>

        
          <div className="mb-4 text-center">

          
        

        {Object.keys(generated).length > 0 &&

          streams.map((stream) => (

            <div
              key={stream.id}
              className="mb-10"
            >

              <h2 className="text-xl font-bold mb-3">
                {stream}
              </h2>

              <div className="text-center mb-4">
                {schoolLogo && (
                  <img
                    src={schoolLogo}
                    alt="School Logo"
                    className="w-24 h-24 mx-auto mb-4 object-contain"
                  />
                )}

                <div>
                  <h1 className="text-3xl font-bold">{schoolName}</h1>

                  <h2 className="text-xl font-semibold">{stream}</h2>

                  <p className="text-gray-600-xl">{currentTerm} - {currentYear}</p>
                </div>

                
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

                  {currentView === 'student' && (
  <tbody>
    {(generated[selectedStream] || []).map((exam, index, fullArray) => {
      const isFirstRowOfGroup = index === 0 || fullArray[index - 1].day !== exam.day;

      return (
        <tr key={`student-${exam.stream}-${exam.day}-${index}`} className="hover:bg-slate-50">
          {isFirstRowOfGroup && (
            <td rowSpan={1} className="border border-slate-300 p-3 font-bold bg-slate-100 align-middle text-center text-slate-900 w-[120px]">
              {exam.day}
            </td>
          )}
          <td className="border border-slate-300 p-3 font-semibold text-center bg-white text-slate-700 w-[100px]">
            {exam.stream}
          </td>
          {examSessions.map((session) => (
            <td key={session.id} className="border border-slate-300 p-2 text-center bg-white min-w-[130px] text-xs">
              {exam[session.name] !== "-" ? (
                <div className="font-semibold text-slate-800 bg-emerald-50 border border-emerald-200 rounded p-2 shadow-sm">
                  {exam[session.name]}
                </div>
              ) : <span className="text-slate-300">-</span>}
            </td>
          ))}
        </tr>
      );
    })}
  </tbody>
)}

                </table>

              </div>


            </div>

          ))}

        </div>

        
        </div>

      )}
      </div>

      

      {/* BLOCK TIMETABLE */}

      {page === "blockTimetable" && (
        
        <div className="bg-white p-6 rounded shadow text-center">

      

          {schoolLogo && (
            <img
              src={schoolLogo}
              alt="School Logo"
              className="w-24 h-24 mx-auto mb-4 object-contain"
            />
          )}

          <h1 className="text-3xl font-bold ">{schoolName}</h1>

          <h2 className="text-xl font-bold">BLOCK TIMETABLE</h2>

          <p className="text-gray-600-xl">{currentTerm} - {currentYear}</p>

          <table className="bg-white-800 text-black">

            <thead className="bg-slate-800 text-white">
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

            {currentView === 'block' && (
  <tbody>
    {streams.flatMap(streamName => generated[streamName] || []).map((exam, index, fullArray) => {
      const currentGroupKey = exam.day;
      const previousGroupKey = index > 0 ? fullArray[index - 1].day : null;
      const isFirstRowOfGroup = index === 0 || previousGroupKey !== currentGroupKey;

      let rowSpanCount = 1;
      if (isFirstRowOfGroup) {
        for (let i = index + 1; i < fullArray.length; i++) {
          if (fullArray[i].day === currentGroupKey) {
            rowSpanCount++;
          } else {
            break;
          }
        }
      }

      return (
        <tr key={`block-${exam.stream}-${exam.day}-${index}`} className="hover:bg-slate-50">
          {isFirstRowOfGroup && (
            <td rowSpan={rowSpanCount} className="border border-slate-300 p-3 font-bold bg-slate-100 align-middle text-center border-r-2 text-slate-900 text-sm w-[120px]">
              {exam.day}
            </td>
          )}
          <td className="border border-slate-300 p-3 font-semibold text-center bg-white text-slate-700 text-sm w-[100px]">
            {exam.stream}
          </td>
          {examSessions.map((session) => (
            <td key={session.id} className="border border-slate-300 p-2 text-center bg-white min-w-[130px] text-xs">
              {exam[session.name] !== "-" ? (
                <div className="font-semibold text-slate-800 bg-blue-50 border border-blue-200 rounded p-2 shadow-sm">
                  {exam[session.name]}
                </div>
              ) : <span className="text-slate-300">-</span>}
            </td>
          ))}
        </tr>
      );
    })}
  </tbody>
)}
          </table>

          

          
        </div>

      )}

      
      {page === "sessions" && (

<div className="bg-white rounded-lg shadow p-6">

<div className="mb-6">

  <button
    onClick={backToDashboard}
    className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-xl shadow"
  >
    ←
  </button>

</div>

<h2 className="text-2xl font-bold mb-6">
Academic Sessions
</h2>

<div className="flex gap-3 mb-6">

<input
type="text"
value={newSession}
onChange={(e)=>setNewSession(e.target.value)}
placeholder="Example: 2026/2027"
className="border rounded p-2 w-72"
/>

<button
onClick={addSession}
className="bg-green-600 hover:bg-green-700 text-white px-5 rounded"
>
Add Session
</button>

</div>

<div className="space-y-2">

{sessions.length===0 && (

<p className="text-gray-500">
No Academic Sessions added.
</p>

)}

{sessions.map(session=>(

<div
key={session}
className="border rounded p-3 flex justify-between items-center"
>

<span className="font-medium">
{session}
</span>

<button
onClick={()=>deleteSession(session)}
className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
>
Delete
</button>

</div>

))}

</div>

</div>

)}

      
      </div>    
      
      
)}
