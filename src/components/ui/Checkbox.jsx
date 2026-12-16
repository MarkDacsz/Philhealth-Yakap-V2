import { forwardRef } from "react";

const Checkbox = forwardRef(function Checkbox({ label, className = "", ...props }, ref) {
  return (
    <label className={`inline-flex items-center gap-2 text-sm text-slate-700 ${className}`.trim()}>
      <input
        ref={ref}
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        {...props}
      />
      {label && <span>{label}</span>}
    </label>
  );
});

export default Checkbox;
