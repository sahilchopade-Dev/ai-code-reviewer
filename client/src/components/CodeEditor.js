export default function CodeEditor({ code, onChange }) {
  return (
    <textarea
      className="w-full h-48 bg-slate-800 border border-slate-700 rounded p-3 font-mono text-sm mb-4"
      placeholder="// Paste your code here"
      value={code}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
