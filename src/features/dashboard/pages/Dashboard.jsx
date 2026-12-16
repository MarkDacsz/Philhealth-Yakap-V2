import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, ListChecks } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">PhilHealth-YAKAP</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Administrator Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Frontend workspace for YAKAP workflows. Priority PCAPI-aligned modules: Primary Care Validator (Service 02) and Selection Masterlist Download (Service 05).
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700"><ShieldCheck size={18} /></div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">Service 02 – Primary Care Validator</h2>
          <p className="mt-1 text-sm text-slate-500">Validate beneficiary PCU, Selection, FPE, Empanelment, and Consultation status by PIN or name+DOB.</p>
          <Link to="/validator" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Open Validator <ArrowRight size={16} /></Link>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700"><ListChecks size={18} /></div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">Service 05 – Selection Masterlist Download</h2>
          <p className="mt-1 text-sm text-slate-500">Retrieve assigned beneficiaries via individual lookup or batch assignment-date download (1–7 day range).</p>
          <Link to="/masterlist" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Open Masterlist <ArrowRight size={16} /></Link>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Quick access</h2>
        <p className="mt-1 text-sm text-slate-500">Existing consultation/forms workflows remain available.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/forms/general-consultation-annex" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Open Consultation Form <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/forms" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            View Forms List
          </Link>
        </div>
      </div>
    </div>
  );
}
