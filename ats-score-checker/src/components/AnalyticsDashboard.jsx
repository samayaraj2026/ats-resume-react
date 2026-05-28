import { useContext } from "react";
import { CandidateContext } from "../context/CandidateContext";

export default function AnalyticsDashboard() {
  const { candidates } = useContext(CandidateContext);

  const total = candidates.length;
  // const evaluation = candidates.filter((c)=>c.evaluation)
  // console.log("evaluation", evaluation);

  const passed = candidates.filter((c) => c.evaluation?.passed).length;
  const rejected = total - passed;

  const avgScore =
    total > 0
      ? Math.round(
        candidates.reduce((sum, c) => sum + (c.evaluation?.score ?? 0), 0) / total
      )
      : 0;

  const stats = [
    { label: "Total Resumes", value: total, color: "bg-orange-200" },
    { label: "Matched Candidates", value: passed, color: "bg-green-200" },
    { label: "Rejected Candidates", value: rejected, color: "bg-red-200" },
    { label: "Avg ATS Score", value: `${avgScore}%`, color: "bg-blue-200" },
  ];

  return (
    <div className="flex flex-wrap justify-evenly gap-4 mb-10">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`min-w-[250px] sm:max-w-xs min-h-[100px] p-5 rounded-xl text-center ${stat.color} shadow-xl transition-transform duration-300 hover:scale-105 hover:-translate-y-1 flex flex-col justify-center items-center`}

        >
          <h1 className="font-bold text-xl">{stat.label}</h1>
          <div className="w-full flex justify-center mt-1">
            <span className="font-semibold bg-white px-3 py-0.5 rounded-full min-w-[28px]">
              {stat.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

