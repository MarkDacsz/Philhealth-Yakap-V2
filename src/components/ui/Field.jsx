export default function Field({ label, required = false, error, children, className = "", htmlFor }) {
  return (
    <label className={`block min-w-0 ${className}`.trim()} htmlFor={htmlFor}>
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-slate-700">
          {label} {required && <span className="text-red-600" aria-hidden="true">*</span>}
        </span>
      )}
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
