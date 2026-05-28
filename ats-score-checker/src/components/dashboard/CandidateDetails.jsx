import ResumeParser from "../parser/ResumeParser";
export default function CandidateDetails({ candidate }) {
  const ev = candidate.evaluation;

  const rows = [
    { label: "Location", value: candidate.location, ok: ev?.checks?.location },
    { label: "Degree/CGPA", value: `${candidate.degree} | ${candidate.cgpa?.toFixed(2)}`, ok: ev?.checks?.education },
    { label: "10th Marks", value: `${candidate.tenth}%`, ok: ev?.checks?.tenth },
    { label: "12th Marks", value: `${candidate.twelfth}%`, ok: ev?.checks?.twelfth },
    { label: "Skills", value: (candidate.skills || []).join(", "), ok: ev?.checks?.skills },
  ];

  return (
    <div className="bg-white p-4 sm:p-5 rounded-2xl shadow mt-3 text-sm">

      {/* <h2 className="text-lg font-bold mb-1">{candidate.name}</h2> */}
      <p className="text-gray-400 text-xs mb-3">{candidate.fileName}</p>

      <ResumeParser candidate={candidate} />

      <h3 className="font-semibold mt-4 mb-2 text-indigo-600">Candidate Evaluation</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-2 border text-gray-600">Criteria</th>
              <th className="p-2 border text-gray-600">Value</th>
              <th className="p-2 border text-gray-600">Result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="even:bg-gray-50">
                <td className="p-2 border font-medium">{row.label}</td>
                <td className={`p-2 border font-medium ${row.ok ? "text-green-700 bg-green-50" : "text-red-600 bg-red-50"}`}>
                  {row.value}
                </td>
                <td className={`p-2 border font-bold ${row.ok ? "text-green-600" : "text-red-500"}`}>
                  {row.ok ? " PASS" : " FAIL"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        {candidate.fileUrl ? (<button
          onClick={() => window.open(candidate.fileUrl, '_blank')}
          className="text-sm px-4 py-1.5 rounded-xl font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition"
        >Preview
        </button>) : (
          <p className="text-gray-400 text-xs mt-2">
            Preview not available. File was uploaded in a previous session.
          </p>
        )}
      </div>
    </div>
  );
}


