export default function ManageActivities({

    selectedActivity,
    setSelectedActivity,
    activityDay,
    setActivityDay,
    activityPeriod,
    setActivityPeriod,
    scheduledActivities,
    setScheduledActivities,
    deleteActivity,
    periods,
    activities,
    backToDashboard

}) {

    return (

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-2xl">

            <button
                onClick={backToDashboard}
                className="bg-blue-700 text-white px-5 py-2 rounded-xl mb-6"
            >
                ←
            </button>

            <h2 className="text-4xl font-bold text-center mb-8 text-red-700">
                📅 Manage Activities
            </h2>

            
                       
                          
                          <div className="mt-3 grid grid-cols-3 gap-3 border p-4 rounded">
                          
                          <select 
                            value={selectedPeriod}
                            onChange={(e) => 
                              setSelectedperiod(e.target.value)
                            }
                          >
                            {periods.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                          
                          <div>
                            {streams.map((stream) => (
                              <label key={stream.id}>
                                <input
                                  type="checkbox"
                                  checked={selectedBlockedClasses.includes(stream.name)}
                                  onChange={() => 
                                    toggleBlockedClass(stream.name)
                                  }
                                  />
                                  {stream.name}
                              </label>
                            ))}
                          </div>
            
                          <button
                            onClick={() => {
                              const updated = [
                                ...blockedPeriods,
                                selectedPeriod
                              ];
            
                              setBlockedPeriods(updated);
            
                              localStorage.setItem(
                                "blockedPeriods",
                                JSON.stringify(updated)
                              );
                            }}
                            className="bg-green-600 text-white px-4 rounded"
                          >
                            Block
                          </button>
                          </div>
            
                          <div className="mt-10 md:grid-cols-3 border p-4 rounded ">
                            <h3 className="font-bold mb-4">
                              Manage Activities
                            </h3>
            
                            <select
                              value={selectedActivity}
                              onChange={(e) => 
                                setSelectedActivity(e.target.value)
                              }
                              className="border p-2 rounded"
                            >
                              <option value="">
                                Select Activity
                              </option>
            
                              {activities.map((activity) => (
                                <option 
                                  key={activity.id}
                                  value={activity.name}
                                >
                                  {activity.name} - {activity.time}
                                </option>
                              ))}
                            </select>
            
                            <select
                              value={activityDay}
                              onChange={(e) =>
                                setActivityDay(e.target.value)
                              }
                              className="border p-2"
                            >
                              <option value="">Day</option>
                              <option>Monday</option>
                              <option>Tuesday</option>
                              <option>Wednesday</option>
                              <option>Thursday</option>
                              <option>Friday</option>
                            </select>
            
                            <select
                              value={activityPeriod}
                              onChange={(e) => 
                                setActivityPeriod(e.target.value)
                              }
                            >
                              {periods.map((p) => (
                                <option key={p} value={p}>
                                  {p}
                                </option>
                              ))}
                            </select>
            
                            <button
                              onClick={() => {
                                const newSchedule = {
                                  id: Date.now(),
                                  name: selectedActivity,
                                  day: activityDay,
                                  period: activityPeriod,
                                };
            
                                const updated = [
                                  ...scheduledActivities,
                                  newSchedule,
                                ];
            
                                setScheduledActivities(updated);
            
                                localStorage.setItem(
                                  "scheduledActivities",
                                  JSON.stringify(updated)
                                );
            
                                setSelectedActivity("");
                                setActivityDay("");
                                setActivityPeriod("");
                              }}
                              className="bg-green-600 text-white px-4 rounded"
                            >
                              Add
                            </button>
            
                            {scheduledActivities.map((a) => (
                              <div
                                key={a.id}
                                className="flex border-b py-2 rounded mb-2 justify-between"
                              >
                                <span>
                                  {a.day} - {a.name} ({a.period})
                                </span>
            
                                <button
                                  onClick={() => 
                                    deleteActivity(a.id)
                                  }
                                  className="bg-red-500 text-white px-2 rounded"
                                >
                                  x
                                </button>
                              </div>
                                
                            ))}
            
                          </div>

        </div>

    );

}