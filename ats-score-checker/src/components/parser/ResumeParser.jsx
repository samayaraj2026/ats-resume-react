export default function ResumeParser({ candidate }) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl text-sm space-y-1 mt-3">
      <h3 className="font-semibold mb-2 text-indigo-600">Parsed Resume Data</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
        <p><span className="text-gray-500">Name:</span> {candidate.name}</p>
        <p><span className="text-gray-500">Location:</span> {candidate.location}</p>
        <p><span className="text-gray-500">Degree:</span> {candidate.degree}</p>
        <p><span className="text-gray-500">CGPA:</span> {candidate.cgpa?.toFixed(2)}</p>
        <p><span className="text-gray-500">10th:</span> {candidate.tenth}%</p>
        <p><span className="text-gray-500">12th:</span> {candidate.twelfth}%</p>
      </div>
      <p><span className="text-gray-500">Skills:</span> {(candidate.skills || []).join(", ")}</p>
    </div>
  );
}
