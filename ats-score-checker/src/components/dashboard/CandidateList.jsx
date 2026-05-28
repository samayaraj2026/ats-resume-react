import MatchResultCard from "../evaluation/MatchResultCard";

export default function CandidateList({ candidates }) {

  if (candidates.length === 0) {
    return (
      <p className="text-center text-gray-400 py-10">
        No candidates match this filter.
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      {candidates.map((c) => (
        <MatchResultCard key={c.id} candidate={c} />
      ))}
    </div>
  );
}
