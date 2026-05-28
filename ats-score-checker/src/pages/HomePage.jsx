import { Link } from "react-router-dom";
import MarqueeImages from "../components/MarqueeImages";

export default function HomePage() {
    return (
        <div className="min-h-[90vh] flex flex-col justify-center items-center
                    bg-white text-black px-6 text-center">

            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">

                <svg className="inline w-17 h-17 mr-2 text-indigo-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
                </svg>
                CV GENIUS <br />
                <span className="text-indigo-500">ATS Analyzer</span>
            </h1>

            <p className="max-w-xl text-lg text-gray-600 mb-8">
                Upload multiple resumes and instantly analyze candidates based on ATS rules,
                scoring system, and smart filtering.
            </p>

            <Link
                to="/upload"
                className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg
                   font-semibold shadow-lg hover:scale-105 hover:bg-indigo-700 transition"
            >
                Get Started
            </Link>

            <div className="grid md:grid-cols-3 gap-6 mt-16 w-full max-w-5xl">
                {[
                    { title: "Fast Parsing", desc: "Extracts text from real PDFs using pdfjs." },
                    { title: "Smart Scoring", desc: "5-rule ATS score with pass/fail verdict." },
                    { title: "Easy Filtering", desc: "Filter by Passed, Failed, or show All." },
                ].map((feature, i) => (
                    <div
                        key={i}
                        className="bg-indigo-50 border border-indigo-200 p-6 rounded-2xl
                       shadow hover:scale-105 transition text-left"
                    >
                        <h3 className="font-semibold text-lg text-indigo-700 mb-1">{feature.title}</h3>
                        <p className="text-sm text-gray-500">{feature.desc}</p>
                    </div>
                ))}
            </div>

            <MarqueeImages />

        </div>
    );
}
