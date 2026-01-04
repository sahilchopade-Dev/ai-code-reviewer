import ScoreBars from "./ScoreBars";

export default function ResultPanel({ result }) {
  if (!result) return null;

  if (result.status === "incorrect") {
    return (
      <div className="bg-red-900/40 border border-red-700 rounded p-4 mt-4">
        <h2 className="font-semibold mb-2">Issues Detected</h2>
        <ul className="list-disc list-inside text-sm">
          {result.issues?.map((issue, idx) => (
            <li key={idx}>{issue}</li>
          ))}
        </ul>
        <h3 className="font-semibold mt-4 mb-2">Corrected Code</h3>
        <pre className="bg-slate-950 p-3 rounded text-xs overflow-auto">
          {result.corrected_code}
        </pre>
      </div>
    );
  }

  if (result.status === "correct") {
    return (
      <div className="bg-emerald-900/40 border border-emerald-700 rounded p-4 mt-4">
        <h2 className="font-semibold mb-2">Code Review</h2>
        <p className="text-sm mb-3">{result.review_summary}</p>
        <ScoreBars scores={result.scores} />
        <h3 className="font-semibold mt-4 mb-2">Suggestions</h3>
        <ul className="list-disc list-inside text-sm">
          {result.suggestions?.map((s, idx) => (
            <li key={idx}>{s}</li>
          ))}
        </ul>
      </div>
    );
  }

  return null;
}
