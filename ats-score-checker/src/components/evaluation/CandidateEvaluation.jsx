import { useState } from "react";
import CandidateDetails from "../dashboard/CandidateDetails";
import Loader from "../common/Loader";

export default function CandidateEvaluation({ candidate }) {
  const result = candidate.evaluation;
  const [showDetails, setShowDetails] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = () => {
    if (showDetails) { setShowDetails(false); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowDetails(true); }, 300);
  };

  const checks = result?.checks || {};
  const criteriaRows = [
    { label: "Location",    ok: checks.location  },
    { label: "Degree/CGPA", ok: checks.education },
    { label: "10th Marks",  ok: checks.tenth     },
    { label: "12th Marks",  ok: checks.twelfth   },
    { label: "Skills",      ok: checks.skills    },
  ];

  return (
    <div className="mt-3">

      <p className="text-sm bg-[#8CC7C4] px-2 p-1 rounded-xl mb-2 w-[150px]">
        ATS Score: <span className="font-semibold text-gray-800">{result?.score ?? 0}%</span>
      </p>

      <p className={`font-semibold mb-2 ${result?.passed ? "text-green-600" : "text-red-500"}`}>
        {result?.passed ? " Passed" : "Rejected"}
      </p>

      <div className="flex flex-wrap gap-1 mb-2">
        {criteriaRows.map((row) => (
          <span
            key={row.label}
            className={`text-xs px-2 py-0.5 rounded-full font-medium
              ${row.ok ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}
          >
            {row.label}: {row.ok ? "PASS" : "FAIL"}
          </span>
        ))}
      </div>

      <button
        onClick={toggle}
        className={`text-sm px-3 py-1 rounded-xl font-semibold text-white cursor-pointer transition
          ${showDetails ? "bg-gray-400 hover:bg-gray-500" : "bg-indigo-500 hover:bg-indigo-600"}`}
      >
        {showDetails ? "Close Details" : "Show Details"}
      </button>

      {loading && <Loader />}
      {showDetails && <CandidateDetails candidate={candidate} />}

    </div>
  );
}
