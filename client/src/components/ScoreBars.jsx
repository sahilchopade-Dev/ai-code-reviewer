export default function ScoreBars({ scores = {} }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
      {Object.entries(scores).map(([key, value]) => (
        <div key={key}>
          <div className="flex justify-between mb-1">
            <span className="capitalize">{key}</span>
            <span>{value}/10</span>
          </div>
          <div className="w-full bg-slate-800 rounded h-2">
            <div
              className="bg-emerald-500 h-2 rounded"
              style={{ width: `${(value / 10) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
