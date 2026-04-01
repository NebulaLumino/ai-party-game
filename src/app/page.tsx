"use client";
import { useState } from "react";

export default function Page() {
  const [formData, setFormData] = useState<Record<string, string>>({
      "gameStyle": "Charades",
      "playerCount": "4-6",
      "ageRange": "Kids (5-10)",
      "duration": "15 minutes",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        gameStyle: formData["gameStyle"],
        playerCount: formData["playerCount"],
        ageRange: formData["ageRange"],
        duration: formData["duration"],
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setResult(data.result);
    } catch { setError("Failed to generate content."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-indigo-200 bg-clip-text text-transparent">
            🎉 AI Party Game
          </h1>
          <p className="text-slate-400">Design fun party games for any group</p>
        </header>

        <form onSubmit={handleGenerate} className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 mb-8 border border-indigo-500/20 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-indigo-300 mb-2">Game Style</label>
              <select value={formData["gameStyle"]} onChange={e => setFormData({...formData, "gameStyle": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {Array.from({length: 8}).map((_, i) => <option key={i}>{["Charades", "Trivia", "Drawing/Pictionary", "Word Game", "Physical Challenge", "Mystery/Deduction", "Icebreaker", "Mixed Mini-Games"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-300 mb-2">Player Count</label>
              <select value={formData["playerCount"]} onChange={e => setFormData({...formData, "playerCount": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {Array.from({length: 4}).map((_, i) => <option key={i}>{["4-6", "6-10", "10-20", "20+"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-300 mb-2">Age Range</label>
              <select value={formData["ageRange"]} onChange={e => setFormData({...formData, "ageRange": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {Array.from({length: 5}).map((_, i) => <option key={i}>{["Kids (5-10)", "Teens (13+)", "Adults (18+)", "All Ages", "Seniors"]}[i]</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-300 mb-2">Duration</label>
              <select value={formData["duration"]} onChange={e => setFormData({...formData, "duration": e.target.value})}
                className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                {Array.from({length: 5}).map((_, i) => <option key={i}>{["15 minutes", "30 minutes", "45 minutes", "60 minutes", "90 minutes"]}[i]</option>)}
              </select>
            </div>          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 rounded-xl font-semibold text-white transition-all disabled:opacity-50">
            {loading ? "Generating..." : "🎉 Generate"}
          </button>
        </form>

        {error && <div className="bg-red-900/40 border border-red-500/40 rounded-xl p-4 text-red-300 mb-6">{error}</div>}

        {result && (
          <div className="bg-slate-800/60 backdrop-blur rounded-2xl p-6 border border-indigo-500/20">
            <h2 className="text-xl font-bold text-indigo-300 mb-4">Generated Content</h2>
            <div className="whitespace-pre-wrap text-slate-200 leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
