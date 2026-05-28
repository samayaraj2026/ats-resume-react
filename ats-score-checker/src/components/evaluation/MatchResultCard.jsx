import CandidateEvaluation from "./CandidateEvaluation";

export default function MatchResultCard({ candidate }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl transition">
      <h3 className="font-bold text-lg">FileName - {candidate.fileName}</h3>
      <p className=" text-md px-2 p-1 rounded-xl mb-2 min-w-[150px] ">Location: {candidate.location}</p>
      <p className="text-gray-400 text-xs">{candidate.degree} · CGPA {candidate.cgpa?.toFixed(2)}</p>

      <CandidateEvaluation candidate={candidate} />
    </div>
  );
}
