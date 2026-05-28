import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();

  const data = location.state;
  const movies = data?.recommendations || [];

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-3xl font-bold text-orange-500 mb-6">
        Recommended Movies 🍿
      </h1>

      <div className="grid gap-4">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="p-4 bg-zinc-900 rounded-xl border border-zinc-800"
          >
            {movie}
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/")}
        className="mt-8 bg-orange-500 px-4 py-2 rounded-xl"
      >
        Back Home
      </button>

    </div>
  );
}

export default Recommendations;