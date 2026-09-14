export default function Streams({

    streams,
    newStream,
    setNewStream,
    addStream,
    deleteStream

}) {

    return (

        <div className="bg-white rounded-2xl shadow-xl p-6">

            <h2 className="text-3xl font-bold mb-6 text-blue-800">
                Manage Streams
            </h2>

            <div className="flex gap-3 mb-6">

                <input
                    value={newStream}
                    onChange={(e)=>setNewStream(e.target.value)}
                    placeholder="Enter Stream"
                    className="border rounded-lg p-3 flex-1"
                />

                <button
                    onClick={addStream}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg"
                >
                    Add
                </button>

            </div>

            <div className="space-y-3">

                {streams.length===0 ? (

                    <p className="text-gray-500">
                        No streams added.
                    </p>

                ) : (

                    streams.map((stream,index)=>(

                        <div
                            key={index}
                            className="flex justify-between items-center border rounded-lg p-3"
                        >

                            <span>{stream.name}</span>

                            <button
                                onClick={()=>deleteStream(index)}
                                className="bg-red-600 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}