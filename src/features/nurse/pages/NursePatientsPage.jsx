import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import { listPatients } from "../../../services/mock/mockPatientService";

export default function NursePatientsPage() {
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  useEffect(() => { listPatients(q).then(setRows); }, [q]);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Nurse Workspace" title="Patient Search" description="Search mock patient records and proceed to validator, masterlist, or clinical forms." />
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="mb-1.5 block text-sm font-medium text-slate-700">Search patient</label>
        <div className="relative max-w-xl">
          <Search size={16} className="pointer-events-none absolute left-3 top-3 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by PIN, name, or status..." className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm" />
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>{["PIN","Name","DOB","Sex","Status","Actions"].map(h=><th key={h} className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-3 py-3 font-mono text-xs text-slate-700">{p.pin}</td>
                  <td className="px-3 py-3 text-slate-800">{p.lastName}, {p.firstName} {p.middleName || ""} {p.ext || ""}</td>
                  <td className="px-3 py-3 text-slate-600">{p.dob}</td>
                  <td className="px-3 py-3 text-slate-600">{p.sex}</td>
                  <td className="px-3 py-3"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{p.status}</span></td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link to="/validator" className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">Validator</Link>
                      <Link to="/masterlist" className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">Masterlist</Link>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={6} className="px-3 py-8 text-center text-sm text-slate-500">No patients found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
