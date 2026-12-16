import { useMemo, useState } from "react";
import { Search, RotateCcw, Download, Printer, ListChecks, Users, UserCheck, UserX, ArrowLeftRight, CalendarRange, FileSpreadsheet, ChevronDown, ChevronUp } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import { getIndividualMasterlist, getBatchMasterlist, getMockAssignments } from "../../../services/mock/mockMasterlistService";
import { validateIndividualMasterlistForm, validateBatchMasterlistForm, normalizePin } from "../../../utils/validators";
import { currentYear, isoToMmDdYyyy } from "../../../utils/dateUtils";
import { assignmentStatusLabel, statusTone } from "../../../utils/formatters";
import { downloadCsv, printHtml } from "../../../utils/exportUtils";

const initialIndividual = { patientPin: "", effYear: currentYear(), consent: false };
const initialBatch = { startDate: "", endDate: "", consent: false };

function pillTone(statusCode) {
  const tone = statusTone(String(statusCode));
  const map = { green: "bg-green-50 text-green-700 border-green-200", red: "bg-red-50 text-red-700 border-red-200", amber: "bg-amber-50 text-amber-700 border-amber-200", slate: "bg-slate-100 text-slate-700 border-slate-200", blue: "bg-blue-50 text-blue-700 border-blue-200" };
  return map[tone] || map.slate;
}

function StatusBadge({ code }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${pillTone(code)}`}>{assignmentStatusLabel(code)} ({code})</span>;
}

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}><Icon size={18} /></div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return <div className="flex justify-between gap-3 border-b border-slate-100 py-1.5 text-sm last:border-0"><span className="text-slate-500">{label}</span><span className="text-right font-medium text-slate-800">{value || "—"}</span></div>;
}

export default function SelectionMasterlistPage() {
  const [tab, setTab] = useState("batch");
  const [individual, setIndividual] = useState(initialIndividual);
  const [batch, setBatch] = useState(initialBatch);
  const [indErrors, setIndErrors] = useState({});
  const [batchErrors, setBatchErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);

  const allMock = getMockAssignments();
  const stats = useMemo(() => ({
    total: allMock.length,
    active: allMock.filter((a) => a.assignment_status === "1").length,
    cancelled: allMock.filter((a) => a.assignment_status === "2").length,
    transferred: allMock.filter((a) => a.assignment_status === "3").length,
  }), [allMock]);

  const runIndividual = async (e) => {
    e.preventDefault();
    const v = validateIndividualMasterlistForm(individual);
    setIndErrors(v.errors);
    if (!v.valid) return;
    setLoading(true); setApiError(null); setResult(null); setExpanded(null);
    try {
      const res = await getIndividualMasterlist({ patient_pin: v.normalized.patientPin, eff_year: v.normalized.effYear || currentYear(), consent: v.normalized.consent });
      setResult({ type: "individual", response: res });
    } catch (err) { setApiError(err.api || { code: 500, message: err.message, errors: [] }); }
    finally { setLoading(false); }
  };

  const runBatch = async (e) => {
    e.preventDefault();
    const v = validateBatchMasterlistForm(batch);
    setBatchErrors(v.errors);
    if (!v.valid) return;
    setLoading(true); setApiError(null); setResult(null); setExpanded(null);
    try {
      const res = await getBatchMasterlist({ start_date: isoToMmDdYyyy(v.normalized.startDate), end_date: isoToMmDdYyyy(v.normalized.endDate), consent: v.normalized.consent });
      setResult({ type: "batch", response: res });
    } catch (err) { setApiError(err.api || { code: 500, message: err.message, errors: [] }); }
    finally { setLoading(false); }
  };

  const records = result?.response?.data?.assignments || [];
  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (statusFilter !== "all" && r.assignment_status !== statusFilter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return [r.patient_pin, r.patient_lname, r.patient_fname, r.patient_mname, r.member_pin, r.member_lname, r.member_fname].some((v) => String(v || "").toLowerCase().includes(q));
    });
  }, [records, query, statusFilter]);

  const exportRows = (rows) => rows.map((r) => ({
    patient_pin: r.patient_pin, patient_lname: r.patient_lname, patient_fname: r.patient_fname, patient_mname: r.patient_mname, patient_extname: r.patient_extname,
    patient_dob: r.patient_dob, patient_sex: r.patient_sex, patient_type: r.patient_type,
    member_pin: r.member_pin, member_lname: r.member_lname, member_fname: r.member_fname, member_mname: r.member_mname, member_extname: r.member_extname,
    member_dob: r.member_dob, member_sex: r.member_sex,
    patient_mobile_no: r.patient_mobile_no, patient_landline_no: r.patient_landline_no,
    member_category: r.member_category, member_category_desc: r.member_category_desc, package_type: r.package_type,
    assignment_date: r.assignment_date, assignment_status: r.assignment_status, assignment_status_label: assignmentStatusLabel(r.assignment_status), eff_year: r.eff_year,
  }));

  const handleExport = () => {
    if (!filtered.length) return;
    const meta = result?.response?.data;
    const suffix = result?.type === "batch" ? `${meta.start_date.replaceAll("/","-")}_to_${meta.end_date.replaceAll("/","-")}` : `eff_${meta.eff_year}`;
    downloadCsv(`yakap-selection-masterlist_${suffix}.csv`, exportRows(filtered));
  };

  const handlePrintList = () => {
    const meta = result?.response?.data;
    if (!meta) return;
    const rows = filtered.map((r) => `<tr>
      <td>${r.patient_pin}</td><td>${r.patient_lname}, ${r.patient_fname} ${r.patient_mname || ""} ${r.patient_extname || ""}</td><td>${r.patient_dob}</td><td>${r.patient_sex}</td><td>${r.patient_type}</td>
      <td>${r.member_pin}</td><td>${r.member_lname}, ${r.member_fname}</td><td>${r.patient_mobile_no || ""}</td><td>${r.member_category || ""}</td><td>${r.package_type}</td><td>${r.assignment_date}</td><td>${assignmentStatusLabel(r.assignment_status)} (${r.assignment_status})</td><td>${r.eff_year}</td>
    </tr>`).join("");
    const html = `<h1>Selection Masterlist</h1><p>Service 05 – PCAPI YAKAP v2.0 (Frontend mock result)</p>
      <div class="meta"><span class="badge">Transmittal: ${meta.transmittal_no}</span> <span class="badge">Accre No.: ${meta.accre_no}</span> <span class="badge">Total: ${meta.total_records}</span> ${meta.start_date ? `<span class="badge">Range: ${meta.start_date} - ${meta.end_date}</span>` : `<span class="badge">Eff. Year: ${meta.eff_year}</span>`}</div>
      <table><thead><tr><th>Patient PIN</th><th>Patient Name</th><th>DOB</th><th>Sex</th><th>Type</th><th>Member PIN</th><th>Member Name</th><th>Mobile</th><th>Category</th><th>Pkg</th><th>Assignment Date</th><th>Status</th><th>Year</th></tr></thead><tbody>${rows || '<tr><td colspan="13">No records</td></tr>'}</tbody></table>
      <p style="margin-top:16px;font-size:11px;color:#64748b;">Generated from frontend mock masterlist. No real PCAPI transaction was performed.</p>`;
    printHtml("Selection Masterlist", html);
  };

  const printSingle = (r) => {
    const meta = result?.response?.data;
    const html = `<h1>Beneficiary Assignment Record</h1><p>Selection Masterlist (Service 05) • Transmittal: ${meta?.transmittal_no || ""}</p>
      <table>
        <tr><th colspan="2">Beneficiary Information</th></tr>
        <tr><td>Patient PIN</td><td>${r.patient_pin}</td></tr><tr><td>Name</td><td>${r.patient_lname}, ${r.patient_fname} ${r.patient_mname || ""} ${r.patient_extname || ""}</td></tr>
        <tr><td>Date of Birth</td><td>${r.patient_dob}</td></tr><tr><td>Sex</td><td>${r.patient_sex}</td></tr><tr><td>Patient Type</td><td>${r.patient_type}</td></tr>
        <tr><th colspan="2">Principal Member</th></tr>
        <tr><td>Member PIN</td><td>${r.member_pin}</td></tr><tr><td>Name</td><td>${r.member_lname}, ${r.member_fname} ${r.member_mname || ""} ${r.member_extname || ""}</td></tr>
        <tr><td>DOB / Sex</td><td>${r.member_dob} / ${r.member_sex}</td></tr>
        <tr><th colspan="2">Contact / Membership / Assignment</th></tr>
        <tr><td>Mobile / Landline</td><td>${r.patient_mobile_no || "—"} / ${r.patient_landline_no || "—"}</td></tr>
        <tr><td>Member Category</td><td>${r.member_category} - ${r.member_category_desc || ""}</td></tr>
        <tr><td>Package Type</td><td>${r.package_type}</td></tr>
        <tr><td>Assignment Date / Year</td><td>${r.assignment_date} / ${r.eff_year}</td></tr>
        <tr><td>Assignment Status</td><td>${assignmentStatusLabel(r.assignment_status)} (${r.assignment_status})</td></tr>
      </table>`;
    printHtml(`Assignment-${r.patient_pin}`, html);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Service 05" title="Selection Masterlist" description="Retrieve beneficiaries assigned to your YAKAP Clinic by individual PIN lookup or by batch assignment-date range." actions={<Badge tone="blue">PCAPI-aligned (mock)</Badge>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total Beneficiaries" value={stats.total} icon={Users} color="bg-blue-50 text-blue-700" />
        <StatCard label="Active Assignments" value={stats.active} icon={UserCheck} color="bg-green-50 text-green-700" />
        <StatCard label="Cancelled Assignments" value={stats.cancelled} icon={UserX} color="bg-red-50 text-red-700" />
        <StatCard label="Transferred Assignments" value={stats.transferred} icon={ArrowLeftRight} color="bg-amber-50 text-amber-700" />
        <StatCard label="Current Effectivity Year" value={currentYear()} icon={CalendarRange} color="bg-slate-100 text-slate-700" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2"><ListChecks size={18} className="text-blue-700" /><h2 className="text-base font-semibold text-slate-900">Masterlist Lookup</h2></div>
          <p className="mt-1 text-sm text-slate-500">Facility is identified by the authenticated token (mocked). Accreditation number is not manually entered.</p>
          <div className="mt-4 flex gap-2 rounded-lg bg-slate-100 p-1">
            <button type="button" onClick={() => setTab("individual")} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium ${tab === "individual" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"}`}>Individual Lookup</button>
            <button type="button" onClick={() => setTab("batch")} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium ${tab === "batch" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"}`}>Batch Download</button>
          </div>

          {tab === "individual" ? (
            <form onSubmit={runIndividual} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">PhilHealth PIN <span className="text-red-500">*</span></label>
                <input value={individual.patientPin} onChange={(e) => setIndividual((p) => ({ ...p, patientPin: normalizePin(e.target.value) }))} maxLength={12} inputMode="numeric" placeholder="12-digit PIN" className={`w-full rounded-lg border px-3 py-2.5 text-sm ${indErrors.patientPin ? "border-red-300" : "border-slate-300"}`} />
                <div className="mt-1 flex justify-between text-xs">{indErrors.patientPin ? <span className="text-red-600">{indErrors.patientPin}</span> : <span className="text-slate-500">Exactly 12 digits.</span>}<span className="text-slate-500">{individual.patientPin.length}/12</span></div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Effectivity Year</label>
                <input value={individual.effYear} onChange={(e) => setIndividual((p) => ({ ...p, effYear: e.target.value.replace(/\D/g, "").slice(0, 4) }))} maxLength={4} placeholder={currentYear()} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${indErrors.effYear ? "border-red-300" : "border-slate-300"}`} />
                {indErrors.effYear ? <p className="mt-1 text-xs text-red-600">{indErrors.effYear}</p> : <p className="mt-1 text-xs text-slate-500">Defaults to current year when blank.</p>}
              </div>
              <label className={`flex items-start gap-3 rounded-lg border px-3 py-3 text-sm ${indErrors.consent ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
                <input type="checkbox" checked={individual.consent} onChange={(e) => setIndividual((p) => ({ ...p, consent: e.target.checked }))} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600" />
                <span><span className="font-medium text-slate-700">Patient consent obtained</span> <span className="text-red-500">*</span><span className="block text-xs text-slate-500">Required before individual masterlist lookup.</span></span>
              </label>
              {indErrors.consent && <p className="text-xs text-red-600">{indErrors.consent}</p>}
              <div className="flex gap-3">
                <button type="submit" disabled={loading} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-70"><Search size={16} />{loading ? "Searching..." : "Search"}</button>
                <button type="button" onClick={() => { setIndividual(initialIndividual); setIndErrors({}); }} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RotateCcw size={16} />Clear</button>
              </div>
            </form>
          ) : (
            <form onSubmit={runBatch} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Start Date <span className="text-red-500">*</span></label>
                <input type="date" value={batch.startDate} onChange={(e) => setBatch((p) => ({ ...p, startDate: e.target.value }))} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${batchErrors.startDate ? "border-red-300" : "border-slate-300"}`} />
                {batchErrors.startDate && <p className="mt-1 text-xs text-red-600">{batchErrors.startDate}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">End Date <span className="text-red-500">*</span></label>
                <input type="date" value={batch.endDate} onChange={(e) => setBatch((p) => ({ ...p, endDate: e.target.value }))} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${batchErrors.endDate ? "border-red-300" : "border-slate-300"}`} />
                {batchErrors.endDate ? <p className="mt-1 text-xs text-red-600">{batchErrors.endDate}</p> : <p className="mt-1 text-xs text-slate-500">Range must be 1–7 days inclusive. Same date is allowed for one day.</p>}
              </div>
              <label className={`flex items-start gap-3 rounded-lg border px-3 py-3 text-sm ${batchErrors.consent ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
                <input type="checkbox" checked={batch.consent} onChange={(e) => setBatch((p) => ({ ...p, consent: e.target.checked }))} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600" />
                <span><span className="font-medium text-slate-700">Patient consent obtained</span> <span className="text-red-500">*</span><span className="block text-xs text-slate-500">Required before batch masterlist download.</span></span>
              </label>
              {batchErrors.consent && <p className="text-xs text-red-600">{batchErrors.consent}</p>}
              <div className="flex gap-3">
                <button type="submit" disabled={loading} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-70"><Download size={16} />{loading ? "Loading..." : "Download / Search"}</button>
                <button type="button" onClick={() => { setBatch(initialBatch); setBatchErrors({}); }} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><RotateCcw size={16} />Clear</button>
              </div>
              <p className="text-xs text-slate-500">Mock demo range with records: 2026-10-17 to 2026-10-23.</p>
            </form>
          )}
        </div>

        <div className="space-y-4">
          {apiError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <p className="font-semibold">Request failed</p>
              <p className="mt-1">{apiError.message}</p>
              <p className="mt-2 text-xs">Code: {apiError.code} {apiError.errors?.[0]?.issue ? `• ${apiError.errors[0].issue}` : ""} {apiError.request_id ? `• Request ID: ${apiError.request_id}` : ""}</p>
            </div>
          )}

          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-200 border-t-blue-700" />
              <p className="mt-3 text-sm font-medium text-slate-700">Retrieving masterlist...</p>
            </div>
          )}

          {!loading && !result && !apiError && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
              <ListChecks size={28} className="mx-auto text-slate-400" />
              <h3 className="mt-3 text-base font-semibold text-slate-900">No masterlist loaded</h3>
              <p className="mt-1 text-sm text-slate-500">Run an individual lookup or batch download to view assigned beneficiaries.</p>
            </div>
          )}

          {result && !loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-semibold text-slate-900">Masterlist Records</h2>
                    <Badge tone="green">Retrieved</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    Transmittal No.: <span className="font-mono text-slate-700">{result.response.data.transmittal_no}</span> • Total: {result.response.data.total_records} • Accre No.: {result.response.data.accre_no}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {result.type === "batch"
                      ? `Date range: ${result.response.data.start_date} to ${result.response.data.end_date}`
                      : `Effectivity year: ${result.response.data.eff_year}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={handleExport} disabled={!filtered.length} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><FileSpreadsheet size={14} />CSV</button>
                  <button type="button" onClick={handlePrintList} disabled={!filtered.length} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><Printer size={14} />Print</button>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 md:flex-row">
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter loaded records by PIN or name..." className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" />
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm md:w-56">
                  <option value="all">All statuses</option>
                  <option value="1">Active (1)</option>
                  <option value="2">Cancelled (2)</option>
                  <option value="3">Transferred (3)</option>
                </select>
              </div>

              {filtered.length === 0 ? (
                <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
                  No records found for the selected filters.
                </div>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        {["Patient PIN", "Patient Name", "DOB / Sex", "Patient Type", "Member PIN", "Assignment Date", "Status", "Eff. Year", ""].map((h) => (
                          <th key={h} className="px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filtered.map((r, idx) => {
                        const key = `${r.patient_pin}-${r.assignment_date}-${idx}`;
                        const isOpen = expanded === key;
                        return (
                          <>
                            <tr key={key} className="hover:bg-slate-50">
                              <td className="px-3 py-3 font-mono text-xs text-slate-700">{r.patient_pin}</td>
                              <td className="px-3 py-3 text-slate-800">{r.patient_lname}, {r.patient_fname} {r.patient_mname || ""} {r.patient_extname || ""}</td>
                              <td className="px-3 py-3 text-slate-600">{r.patient_dob} / {r.patient_sex}</td>
                              <td className="px-3 py-3 text-slate-600">{r.patient_type}</td>
                              <td className="px-3 py-3 font-mono text-xs text-slate-700">{r.member_pin}</td>
                              <td className="px-3 py-3 text-slate-600">{r.assignment_date}</td>
                              <td className="px-3 py-3"><StatusBadge code={r.assignment_status} /></td>
                              <td className="px-3 py-3 text-slate-600">{r.eff_year}</td>
                              <td className="px-3 py-3">
                                <button type="button" onClick={() => setExpanded(isOpen ? null : key)} className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50">
                                  {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />} {isOpen ? "Hide" : "Details"}
                                </button>
                              </td>
                            </tr>
                            {isOpen && (
                              <tr className="bg-slate-50/70">
                                <td colSpan={9} className="px-3 py-4">
                                  <div className="grid gap-4 md:grid-cols-3">
                                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Beneficiary</p>
                                      <DetailRow label="Name" value={`${r.patient_lname}, ${r.patient_fname} ${r.patient_mname || ""} ${r.patient_extname || ""}`} />
                                      <DetailRow label="PIN" value={r.patient_pin} />
                                      <DetailRow label="DOB" value={r.patient_dob} />
                                      <DetailRow label="Sex" value={r.patient_sex} />
                                      <DetailRow label="Patient Type" value={r.patient_type === "MM" ? "MM (Member)" : r.patient_type === "DD" ? "DD (Dependent)" : r.patient_type} />
                                    </div>
                                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Principal Member</p>
                                      <DetailRow label="Name" value={`${r.member_lname}, ${r.member_fname} ${r.member_mname || ""} ${r.member_extname || ""}`} />
                                      <DetailRow label="Member PIN" value={r.member_pin} />
                                      <DetailRow label="DOB" value={r.member_dob} />
                                      <DetailRow label="Sex" value={r.member_sex} />
                                      <DetailRow label="Category" value={`${r.member_category || ""} ${r.member_category_desc ? `- ${r.member_category_desc}` : ""}`} />
                                    </div>
                                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Contact / Assignment</p>
                                      <DetailRow label="Mobile" value={r.patient_mobile_no} />
                                      <DetailRow label="Landline" value={r.patient_landline_no} />
                                      <DetailRow label="Package Type" value={r.package_type} />
                                      <DetailRow label="Assignment Date" value={r.assignment_date} />
                                      <DetailRow label="Status" value={`${assignmentStatusLabel(r.assignment_status)} (${r.assignment_status})`} />
                                      <div className="mt-3">
                                        <button type="button" onClick={() => printSingle(r)} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Printer size={14} />Print record</button>
                                      </div>
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
