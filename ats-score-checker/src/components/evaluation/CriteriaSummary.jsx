import { rules } from "../../utils/atsRules";

export default function CriteriaSummary() {
  return (
    <div className="bg-indigo-100 p-4 rounded-xl mt-4">
      <h3 className="font-semibold mb-2">Active Hiring Criteria</h3>
      <ul className="text-sm list-disc ml-4 space-y-1">
        <li><strong>Location:</strong> {rules.location.join(" or ")}</li>
        <li><strong>BE / ME:</strong> CGPA &gt;= {rules.minCGPA}</li>
        <li><strong>MSc / MCA:</strong> Percentage &gt;= {rules.minPercentage}%</li>
        <li><strong>10th &amp; 12th Marks:</strong> Min {rules.minMarks}%</li>
        <li><strong>Skills:</strong> At least one skill listed</li>
        <li><strong>Pass threshold:</strong> 3 out of 5 rules must pass</li>
      </ul>
    </div>
  );
}
