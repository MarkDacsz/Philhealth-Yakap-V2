import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import { formCategories } from "../data/formsCatalog";

export default function FormsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="PhilHealth-YAKAP"
        title="Forms"
        description="Temporary forms index. Implemented forms are available now, and additional PDF-based forms will be added here as they are completed."
      />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="space-y-6">
          {formCategories.map((category) => (
            <section key={category.title} aria-labelledby={`forms-${category.title}`}>
              <h2 id={`forms-${category.title}`} className="text-base font-semibold text-slate-900">
                {category.title}
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
                {category.items.map((item) => (
                  <li key={item.name} className="pl-1">
                    {item.status === "available" && item.path ? (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <Link
                          to={item.path}
                          className="inline-flex items-center gap-1 font-medium text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-blue-800"
                        >
                          {item.name}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                        {item.description && (
                          <span className="text-slate-500">— {item.description}</span>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-slate-700">{item.name}</span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
                          Upcoming
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-500">
        This is a temporary frontend index. Form names and categories may change when the official PhilHealth-YAKAP document list is finalized.
      </p>
    </div>
  );
}
