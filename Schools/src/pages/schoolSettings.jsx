export default function SchoolSettings(props){

const{

schoolName,
setSchoolName,

schoolLogo,
setSchoolLogo,

currentTerm,
setCurrentTerm,

currentYear,
setCurrentYear,

saveSettings

}=props;



    return (

       
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-2xl">
        <div className="mb-6">

          

        </div>

        <h2 className="text-4xl font-bold text-center mb-10 text-blue-900">
          School Settings
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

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

            <button

onClick={saveSettings}

className="bg-blue-700 text-white px-8 py-3 rounded-xl"

>

Save Settings

</button>

          </div>


        </div>
     )}


    

    


      