import { useState } from "react";
import CodeEditor from "../components/CodeEditor";
import ResultPanel from "../components/ResultPanel";
import { reviewCodeRequest } from "../services/api";

export default function Home() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleReview = async () => {
    setLoading(true);
    setResult(null);
    try {
      const data = await reviewCodeRequest(code, language);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Error calling API");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="w-full max-w-4xl p-6">
        <h1 className="text-2xl font-semibold mb-4">AI Code Reviewer (Demo)</h1>

        <div className="mb-4 flex gap-4">
          <select
            className="bg-slate-800 border border-slate-700 rounded px-3 py-2"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="python">Python</option>
            <option value="sql">SQL</option>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
          </select>
          <button
            onClick={handleReview}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded disabled:opacity-50"
          >
            {loading ? "Reviewing..." : "Review Code"}
          </button>
        </div>

        <CodeEditor code={code} onChange={setCode} />
        <ResultPanel result={result} />
      </div>
    </div>
  );
}
