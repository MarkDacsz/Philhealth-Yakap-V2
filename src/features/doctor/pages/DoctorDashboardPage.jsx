import { Link } from "react-router-dom";
import { Stethoscope, ShieldCheck, ListChecks, Users, ClipboardList, FileText } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";

const cards = [
  { title: "Patient Queue", desc: "View patients waiting for consultation (mock).", to: "/doctor/queue", icon: Users, color: "bg-blue-50 text-blue-700" },
  { title: "Primary Care Validator", desc: "Review beneficiary YAKAP standing before consultation (Service 02).", to: "/validator", icon: ShieldCheck, color: "bg-green-50 text-green-700" },
  { title: "Selection Masterlist", desc: "Confirm assignment records (Service 05).", to: "/masterlist", icon: ListChecks, color: "bg-amber-50 text-amber-700" },
  { title: "Consultation Forms", desc: "Open consultation and clinical forms.", to: "/consultation", icon: Stethoscope, color: "bg-violet-50 text-violet-700" },
  { title: "Patient Records", desc: "Review mock patient records and encounter history.", to: "/doctor/records", icon: FileText, color: "bg-slate-100 text-slate-700" },
  { title: "Forms Index", desc: "Browse all available YAKAP forms.", to: "/forms", icon: ClipboardList, color: "bg-rose-50 text-rose-700" },
];

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Doctor Workspace" title="Doctor Dashboard" description="Frontend doctor workflow for queue review, validator/masterlist checks, consultation, and clinical documentation." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => { const Icon = c.icon; return (
          <Link key={c.title} to={c.to} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.color}`}><Icon size={18} /></div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">{c.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{c.desc}</p>
          </Link>
        );})}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Suggested doctor workflow (provisional)</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
          <li>Review patient queue and open the patient record.</li>
          <li>Check Primary Care Validator / Masterlist status as needed.</li>
          <li>Review vitals/FPE and complete consultation documentation.</li>
          <li>Record diagnosis, treatment plan, diagnostics, medicines, and referrals (forms/placeholders).</li>
          <li>Finalize consultation and save/print frontend draft.</li>
        </ol>
        <p className="mt-3 text-xs text-slate-500">Note: Clinical workflow steps are provisional UI scaffolding; Service 02/05 behavior is aligned to the PCAPI guide.</p>
      </div>
    </div>
  );
}
