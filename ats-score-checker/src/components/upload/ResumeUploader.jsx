import { useState, useContext } from "react";
import { CandidateContext } from "../../context/CandidateContext";
import { parseResume } from "../../utils/resumeParser";
import { useNavigate } from "react-router-dom";
import Loader from "../common/Loader";
import BackButton from "../button/BackButton";

export default function ResumeUploader() {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState("");   

    const { candidates, setCandidates } = useContext(CandidateContext);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const handleUpload = async () => {
        if (files.length === 0) return alert("Please select at least one PDF file.");

        setLoading(true);
        const newlyParsed = [];

        for (let i = 0; i < files.length; i++) {
            setProgress(`Parsing ${i + 1} of ${files.length}...`);
            const candidate = await parseResume(files[i], i + 1);
            console.log("candidateasync-->", candidate);
            
            newlyParsed.push(candidate);
        }

        console.log("newlyparsed:",newlyParsed);
        
        setCandidates([...candidates, ...newlyParsed]);

        setLoading(false);
        navigate("/results");
    };

    return (
        <>
            <BackButton to={'/'} />
            <div className="bg-white p-8 rounded-3xl shadow-xl text-center">
                <h2 className="text-2xl font-bold mb-6">Upload Your Resumes</h2>

                <input
                    type="file"
                    multiple
                    accept=".pdf,.docx,.doc"
                    onChange={handleFileChange}
                    className="w-full border-2 border-dashed border-indigo-400 p-6 rounded-xl
                   cursor-pointer hover:bg-indigo-50 transition"
                />

                {files.length > 0 && (
                    <div className="mt-4 text-left">
                        <p className="font-semibold mb-2">Selected Files ({files.length}):</p>
                        <ul className="text-sm text-gray-600 space-y-1 max-h-40 overflow-y-auto">
                            {files.map((f, i) => (
                                <li key={i} className="flex items-center gap-2">
                                    <span className="text-indigo-400">📄</span> {f.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {candidates.length > 0 && (
                    <p className="mt-3 text-sm text-gray-400">
                        {candidates.length} resume{candidates.length !== 1 ? "s" : ""} already uploaded — new files will be added to them.
                    </p>
                )}

                <button
                    onClick={handleUpload}
                    disabled={loading}
                    className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold
                   hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? progress : "Upload & Analyze"}
                </button>

                {loading && <Loader />}
            </div>
        </>
    );
}