import { useEffect, useState } from "react";
import PageHeader from "../../../components/common/PageHeader";
import { listPatients } from "../../../services/mock/mockPatientService";

export default function DoctorRecordsPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => { listPatients("").then(setRows); }, []);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Doctor Workspace" title="Patient Records" description="Mock patient records summary for frontend consultation workflow." />
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50"><tr>{["PIN","Name","DOB","Sex","Contact","Barangay","Status"].map(h=><th key={h} className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-3 py-3 font-mono text-xs text-slate-700">{p.pin}</td>
                  <td className="px-3 py-3 text-slate-800">{p.lastName}, {p.firstName} {p.middleName || ""} {p.ext || ""}</td>
                  <td className="px-3 py-3 text-slate-600">{p.dob}</td>
                  <td className="px-3 py-3 text-slate-600">{p.sex}</td>
                  <td className="px-3 py-3 text-slate-600">{p.contact}</td>
                  <td className="px-3 py-3 text-slate-600">{p.barangay}</td>
                  <td className="px-3 py-3 text-slate-600">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">Temporary mock records. Detailed clinical history will be wired to backend/services in future integration.</p>
      </div>
    </div>
  );
}
