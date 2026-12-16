import { Link } from "react-router-dom";
import { Users, ShieldCheck, ListChecks, Activity, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";

const cards = [
  { title: "Patient Search", desc: "Find beneficiaries and review basic patient information.", to: "/nurse/patients", icon: Users, color: "bg-blue-50 text-blue-700" },
  { title: "Primary Care Validator", desc: "Check PCU, Selection, FPE, Empanelment, and Consultation status (Service 02).", to: "/validator", icon: ShieldCheck, color: "bg-green-50 text-green-700" },
  { title: "Selection Masterlist", desc: "Review assigned beneficiaries by PIN or batch date range (Service 05).", to: "/masterlist", icon: ListChecks, color: "bg-amber-50 text-amber-700" },
  { title: "Vital Signs", desc: "Record patient vital signs before physician consultation.", to: "/nurse/vital-signs", icon: Activity, color: "bg-rose-50 text-rose-700" },
  { title: "FPE / Forms", desc: "Access YAKAP forms and the First Patient Encounter workflow.", to: "/forms/fpe", icon: ClipboardList, color: "bg-slate-100 text-slate-700" },
];

export default function NurseDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Nurse Workspace" title="Nurse Dashboard" description="Frontend nurse workflow for beneficiary lookup, validation, masterlist review, vitals, and FPE preparation." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link key={c.title} to={c.to} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.color}`}><Icon size={18} /></div>
              <h2 className="mt-4 text-base font-semibold text-slate-900">{c.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{c.desc}</p>
            </Link>
          );
        })}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Suggested nurse workflow (provisional)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
          <li>Search/select beneficiary and review patient information.</li>
          <li>Run Primary Care Validator (Service 02) and check YAKAP standing.</li>
          <li>Check Selection Masterlist (Service 05) when assignment confirmation is needed.</li>
          <li>Record vital signs and complete FPE/health screening forms.</li>
          <li>Prepare the record for physician consultation.</li>
        </ol>
      </div>
    </div>
  );
}
