export default function SchoolInformation({

    schoolName,
    setSchoolName,

    schoolLogo,
    setSchoolLogo,

    currentYear,
    setCurrentYear,

    currentTerm,
    setCurrentTerm

}){

    return(

        <div className="bg-white p-6 rounded shadow">

            <div className="mb-6">

  <button
    onClick={backToDashboard}
    className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-xl shadow"
  >
    ←
  </button>

</div>

            <h2 className="text-2xl font-bold mb-6">
                School Information
            </h2>

            <div className="grid grid-cols-2 gap-6">

                <div>

                    <label className="font-semibold">
                        School Name
                    </label>

                    <input
                        value={schoolName}
                        onChange={e=>setSchoolName(e.target.value)}
                        className="border p-2 rounded w-full"
                    />

                </div>

                <div>

                    <label className="font-semibold">
                        Academic Year
                    </label>

                    <select
                        value={currentYear}
                        onChange={e=>setCurrentYear(e.target.value)}
                        className="border p-2 rounded w-full"
                    >

                        <option>2026</option>
                        <option>2027</option>
                        <option>2028</option>
                        <option>2029</option>

                    </select>

                </div>

                <div>

                    <label className="font-semibold">
                        Current Term
                    </label>

                    <select
                        value={currentTerm}
                        onChange={e=>setCurrentTerm(e.target.value)}
                        className="border p-2 rounded w-full"
                    >

                        <option>Term 1</option>
                        <option>Term 2</option>
                        <option>Term 3</option>

                    </select>

                </div>

                <div>

                    <label className="font-semibold">
                        School Logo
                    </label>

                    <input
                        type="file"
                        accept="image/*"

                        onChange={e=>{

                            const file=e.target.files[0];

                            if(!file)return;

                            const reader=new FileReader();

                            reader.onload=()=>{

                                setSchoolLogo(reader.result);

                            };

                            reader.readAsDataURL(file);

                        }}

                    />

                    {schoolLogo && (

                        <img

                            src={schoolLogo}

                            alt="logo"

                            className="w-24 mt-3"

                        />

                    )}

                </div>

            </div>

        </div>

    );

}