"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ genre: "", plot: "", tone: "", characters: "" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const prompt = `You are a professional film screenwriter. Write a complete, production-ready film script based on the following brief:\n\nGenre: ${form.genre}\nPlot: ${form.plot}\nTone: ${form.tone}\nCharacters: ${form.characters}\n\nWrite the script with proper formatting: scene headings (INT./EXT.), action lines, character names, dialogue, and parentheticals. Include at least 3 scenes with clear story beats.`;
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const data = await res.json();
    setOutput(data.result || "No output generated.");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "hsl(0, 70%, 55%)" }}>
          🎬 AI Film Script Generator
        </h1>
        <p className="text-gray-400 text-center mb-8">Craft compelling screenplays from a simple premise</p>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <input
            className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Genre (e.g. Neo-noir thriller, coming-of-age drama)"
            value={form.genre}
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
          />
          <textarea
            className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 h-28 resize-none"
            placeholder="Plot summary — what happens in your story?"
            value={form.plot}
            onChange={(e) => setForm({ ...form, plot: e.target.value })}
          />
          <input
            className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Tone (e.g. gritty, whimsical, tense)"
            value={form.tone}
            onChange={(e) => setForm({ ...form, tone: e.target.value })}
          />
          <input
            className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
            placeholder="Main characters (e.g. Detective Sarah, The Informant)"
            value={form.characters}
            onChange={(e) => setForm({ ...form, characters: e.target.value })}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all disabled:opacity-50"
            style={{ background: "hsl(0, 70%, 55%)" }}
          >
            {loading ? "Writing script..." : "Generate Script"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-6">
            <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm">{output}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
