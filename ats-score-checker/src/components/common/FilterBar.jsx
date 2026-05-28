export default function FilterBar({ filter, setFilter, degrees, locations }) {
  const activeStatus = (name) =>
    filter.status === name ? "ring-2 ring-offset-1 ring-indigo-400 scale-105" : "";

  return (
    <div className="bg-white p-4 rounded-2xl shadow mb-5 space-y-3">

      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setFilter({ ...filter, status: "all" })}
          className={`btn ${activeStatus("all")}`}>All</button>

        <button onClick={() => setFilter({ ...filter, status: "passed" })}
          className={`btn bg-green-500 hover:bg-green-600 text-white ${activeStatus("passed")}`}>
          Matched
        </button>

        <button onClick={() => setFilter({ ...filter, status: "failed" })}
          className={`btn bg-red-500 hover:bg-red-600 text-white ${activeStatus("failed")}`}>
          Not Matched
        </button> 
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={filter.degree}
          onChange={(e) => setFilter({ ...filter, degree: e.target.value })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full sm:w-auto"
        >
          <option value="">All Degrees</option>
          {degrees.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        <select
          value={filter.location}
          onChange={(e) => setFilter({ ...filter, location: e.target.value })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full sm:w-auto"
        >
          <option value="">All Locations</option>
          {locations.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>

        <select
          value={filter.score}
          onChange={(e) => setFilter({ ...filter, score: e.target.value })}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-full sm:w-auto"
        >
          <option value="">All Scores</option>
          <option value="80">Score 80%+</option>
          <option value="60">Score 60%+</option>
          <option value="40">Score 40%+</option>
        </select>

        <button
          onClick={() => setFilter({ status: "all", degree: "", location: "", score: "" })}
          className="text-sm font-semibold hover:text-red-600 bg-cyan-300 px-2 rounded-xl"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}
