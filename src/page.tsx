"use client";
import { useState } from "react";

type FormData = Record<string, string>;

export default function Home() {
  const [form, setForm] = useState<FormData>({});
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formData: form }),
    });
    const data = await res.json();
    setOutput(data.result || data.error || "No output generated.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8 pb-6" style={{ borderBottom: "2px solid hsl(0, 70%, 45%)" }}>
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(0, 70%, 55%)" }}>AI Film Script Generator</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Genre</label>
            <input
              type="text"
              placeholder="Genre"
              value={form["genre"] || ""}
              onChange={e => setForm(f => ({ ...f, "genre": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Logline</label>
            <input
              type="text"
              placeholder="Logline"
              value={form["logline"] || ""}
              onChange={e => setForm(f => ({ ...f, "logline": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Tone</label>
            <input
              type="text"
              placeholder="Tone"
              value={form["tone"] || ""}
              onChange={e => setForm(f => ({ ...f, "tone": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Protagonist</label>
            <input
              type="text"
              placeholder="Protagonist"
              value={form["protagonist"] || ""}
              onChange={e => setForm(f => ({ ...f, "protagonist": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Antagonist</label>
            <input
              type="text"
              placeholder="Antagonist"
              value={form["antagonist"] || ""}
              onChange={e => setForm(f => ({ ...f, "antagonist": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Setting</label>
            <input
              type="text"
              placeholder="Setting"
              value={form["setting"] || ""}
              onChange={e => setForm(f => ({ ...f, "setting": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Audience</label>
            <input
              type="text"
              placeholder="Audience"
              value={form["audience"] || ""}
              onChange={e => setForm(f => ({ ...f, "audience": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1 capitalize">Runtime</label>
            <input
              type="text"
              placeholder="Runtime"
              value={form["runtime"] || ""}
              onChange={e => setForm(f => ({ ...f, "runtime": e.target.value }))}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-0"
            />
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all disabled:opacity-50"
            style={{ backgroundColor: "hsl(0, 70%, 55%)" }}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </form>
        {error && <div className="bg-red-900/30 border border-red-800 text-red-300 rounded-lg px-4 py-3 mb-4">{error}</div>}
        {output && <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <pre className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</pre>
        </div>}
      </div>
    </div>
  );
}
