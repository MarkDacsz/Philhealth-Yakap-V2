import { useState } from "react";
import PageHeader from "../../../components/common/PageHeader";

const initial = { patientPin: "", bpSystolic: "", bpDiastolic: "", heartRate: "", respiratoryRate: "", temperature: "", weightKg: "", heightCm: "", notes: "" };

export default function VitalSignsPage() {
  const [form, setForm] = useState(initial);
  const [saved, setSaved] = useState(null);
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const submit = (e) => { e.preventDefault(); setSaved({ ...form, savedAt: new Date().toLocaleString() }); };
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Nurse Workspace" title="Vital Signs" description="Record patient vital signs (frontend mock). This prepares the patient record for physician consultation." />
      {saved && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Vital signs draft saved locally at {saved.savedAt}. No data was transmitted.</div>}
      <form onSubmit={submit} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:col-span-2"><label className="mb-1.5 block text-sm font-medium text-slate-700">Patient PIN (optional)</label><input value={form.patientPin} onChange={(e)=>set("patientPin", e.target.value.replace(/\D/g,'').slice(0,12))} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" placeholder="12-digit PIN"/></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">BP Systolic (mmHg)</label><input value={form.bpSystolic} onChange={(e)=>set("bpSystolic",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">BP Diastolic (mmHg)</label><input value={form.bpDiastolic} onChange={(e)=>set("bpDiastolic",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Heart Rate (/min)</label><input value={form.heartRate} onChange={(e)=>set("heartRate",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Respiratory Rate (/min)</label><input value={form.respiratoryRate} onChange={(e)=>set("respiratoryRate",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Temperature (°C)</label><input value={form.temperature} onChange={(e)=>set("temperature",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Weight (kg)</label><input value={form.weightKg} onChange={(e)=>set("weightKg",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-700">Height (cm)</label><input value={form.heightCm} onChange={(e)=>set("heightCm",e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
          <div className="md:col-span-2 xl:col-span-4"><label className="mb-1.5 block text-sm font-medium text-slate-700">Notes</label><textarea value={form.notes} onChange={(e)=>set("notes",e.target.value)} rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" /></div>
        </div>
        <div className="mt-4 flex gap-3">
          <button type="submit" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Save draft</button>
          <button type="button" onClick={()=>{setForm(initial); setSaved(null);}} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Clear</button>
        </div>
      </form>
    </div>
  );
}
