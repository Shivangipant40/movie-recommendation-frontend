import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input) return;

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/recommend", {
        input: input,
      });

      navigate("/recommendation", {
        state: res.data,
      });

    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
        <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            <p className="text-orange-500 uppercase tracking-widest font-semibold">
              AI  Powered Movies Recommendations
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Discover Movies
              <span className="text-orange-500"> Based On Your Mood</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed">
              Get personalized movie recommendations instantly using AI.
              Just describe what you like.
            </p>

            {/* FORM */}
            <form className="space-y-4" onSubmit={handleSubmit}>

              <textarea
                id="movieInput"
                name="movieInput"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. emotional sci-fi movies with stunning visuals"
                className="w-full h-32 bg-zinc-900 border border-zinc-700 rounded-2xl p-4 resize-none focus:outline-none focus:border-orange-500 transition"
              />

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 transition duration-300 py-4 rounded-2xl font-semibold shadow-lg"
              >
                {loading ? "Thinking..." : "Get Recommendations"}
              </button>

            </form>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative">

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-5 shadow-2xl">

              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">
                  Trending Picks
                </h2>

                <span className="text-orange-500 text-sm">
                  AI Curated
                </span>
              </div>

              {[
                "Interstellar",
                "Blade Runner 2049",
                "Mad Max: Fury Road",
              ].map((movie, index) => (
                <div
                  key={index}
                  className="bg-black border border-zinc-800 rounded-2xl p-4 hover:border-orange-500 transition"
                >
                  <h3 className="font-semibold text-lg">
                    {movie}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    AI generated recommendation preview
                  </p>
                </div>
              ))}

            </div>

            {/* glow effect */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 blur-3xl rounded-full"></div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Home;