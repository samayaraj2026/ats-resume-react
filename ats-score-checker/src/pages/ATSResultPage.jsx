import { useState, useContext } from "react";
import { CandidateContext } from "../context/CandidateContext";
import { evaluateCandidate } from "../utils/scoringHelpers";
import CandidateList from "../components/dashboard/CandidateList";
import CriteriaSummary from "../components/evaluation/CriteriaSummary";
import FilterBar from "../components/common/FilterBar";
import AnalyticsDashboard from "../components/AnalyticsDashboard";
import BackButton from "../components/button/BackButton";

export default function ATSResultPage() {
  const { candidates } = useContext(CandidateContext);

  const [filter, setFilter] = useState({
    status: "all",
    degree: "",
    location: "",
    score: ""
  });

  const uniqueDegrees = [...new Set(candidates.map((c) => c.degree).filter(Boolean))];
  console.log("uniqueDegrees-->", uniqueDegrees);

  const uniqueLocations = [...new Set(candidates.map((c) => c.location).filter(Boolean))];
  console.log("uniqueLocations-->", uniqueLocations);

  const filtered = candidates.filter((c) => {
    const result = c.evaluation ?? evaluateCandidate(c);
    console.log("result passed-->", result.passed);

    if (filter.status === "passed" && !result.passed) return false;
    if (filter.status === "failed" && result.passed) return false;
    if (filter.degree && c.degree !== filter.degree) return false;
    if (filter.location && c.location !== filter.location) return false;
    if (filter.score && result.score < parseInt(filter.score)) return false;
    return true;
  });

  console.log("filtered data", filtered)

  const matched = filtered.filter((c) => (c.evaluation ?? evaluateCandidate(c)).passed);
  console.log("matched data-->", matched);

  const notMatched = filtered.filter((c) => !(c.evaluation ?? evaluateCandidate(c)).passed);
  console.log("notMatched data-->", notMatched);

  return (
    <div className="p-4 sm:p-6 md:p-10 max-w-7xl mx-auto">
      <BackButton to="/upload" />

      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">ATS Analysis Results</h1>

      <AnalyticsDashboard />

      <CriteriaSummary />

      <div className="mt-8">
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          degrees={uniqueDegrees}
          locations={uniqueLocations}
        />

        <p className="text-sm text-gray-400 mb-6">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of {candidates.length} candidates
        </p>
 
        {filter.status === "all" ? (
          <>
            <div className="mb-8">
              <h2 className="text-lg font-bold text-green-600 mb-3">
                Matched Candidates ({matched.length})
              </h2>
              <CandidateList candidates={matched} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-red-500 mb-3">
                Not Matched Candidates ({notMatched.length})
              </h2>
              <CandidateList candidates={notMatched} />
            </div>
          </>
        ) : (
          <CandidateList candidates={filtered} />
        )}
      </div>
    </div>
  );
}
