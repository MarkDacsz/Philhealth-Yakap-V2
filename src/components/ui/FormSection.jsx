export default function FormSection({ title, description, children, className = "" }) {
  return (
    <section className={`rounded-xl border border-slate-200 bg-white shadow-sm ${className}`.trim()}>
      {(title || description) && (
        <div className="border-b border-slate-200 px-5 py-4">
          {title && <h2 className="font-semibold text-slate-900">{title}</h2>}
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 xl:grid-cols-3">
        {children}
      </div>
    </section>
  );
}
