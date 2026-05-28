import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col justify-center items-center min-h-[88vh]
                    bg-gradient-to-br from-indigo-50 to-purple-50 text-center px-6">

      <p className="text-9xl font-black text-indigo-200 select-none">404</p>

      <h2 className="text-3xl font-bold text-gray-700 mt-2">Page Not Found</h2>
      <p className="text-gray-400 mt-2 mb-8 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold
                   hover:bg-indigo-700 transition" 
      >
        Go back Home
      </Link>

    </div>
  );
}
