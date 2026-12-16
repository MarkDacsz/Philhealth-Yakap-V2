export default function Badge({ children, tone = "blue", className = "" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-800",
    amber: "bg-amber-50 text-amber-800",
    green: "bg-green-50 text-green-800",
    slate: "bg-slate-100 text-slate-700",
  };

  return (
    <span className={`inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-medium ${tones[tone] || tones.blue} ${className}`.trim()}>
      {children}
    </span>
  );
}
