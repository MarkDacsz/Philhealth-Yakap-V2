import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";
import { listPatients } from "../../../services/mock/mockPatientService";

export default function DoctorQueuePage() {
  const [rows, setRows] = useState([]);
  useEffect(() => { listPatients("").then((all) => setRows(all.filter((p) => p.status !== "Completed"))); }, []);
  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Doctor Workspace" title="Patient Queue" description="Patients waiting for consultation (mock frontend queue)." />
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50"><tr>{["PIN","Name","DOB","Status","Actions"].map(h=><th key={h} className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-3 py-3 font-mono text-xs text-slate-700">{p.pin}</td>
                  <td className="px-3 py-3 text-slate-800">{p.lastName}, {p.firstName} {p.middleName || ""}</td>
                  <td className="px-3 py-3 text-slate-600">{p.dob}</td>
                  <td className="px-3 py-3"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">{p.status}</span></td>
                  <td className="px-3 py-3"><div className="flex flex-wrap gap-2">
                    <Link to="/consultation" className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">Open Consultation</Link>
                    <Link to="/validator" className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">Validator</Link>
                  </div></td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={5} className="px-3 py-8 text-center text-sm text-slate-500">No patients in queue.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
