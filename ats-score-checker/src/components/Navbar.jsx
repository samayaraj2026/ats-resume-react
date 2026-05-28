import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const linkStyle = (path) =>
    `px-4 py-2 rounded-lg transition ${pathname === path
      ? "bg-white text-indigo-600 font-semibold"
      : "text-white hover:bg-white/20"
    }`;

  return (
    <nav className="bg-blue-300 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4"
      >

        <h1 className="text-white font-bold text-xl flex items-center gap-2">
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
            <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
          </svg>
          CV Genius
        </h1>

        <div className="flex gap-2 flex-wrap">
          <Link to="/" className={linkStyle("/")}>Home</Link>
          <Link to="/upload" className={linkStyle("/upload")}>Upload</Link>
          <Link to="/results" className={linkStyle("/results")}>Results</Link>
        </div>

      </div>
    </nav>
  );
}
