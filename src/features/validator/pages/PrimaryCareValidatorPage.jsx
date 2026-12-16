import { useMemo, useState } from "react";
import { Search, RotateCcw, Printer, RefreshCw, ShieldCheck, Info, AlertCircle, CheckCircle2, XCircle, Clock } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import { validateBeneficiary } from "../../../services/mock/mockValidatorService";
import { validateValidatorForm, normalizePin } from "../../../utils/validators";
import { currentYear } from "../../../utils/dateUtils";
import { displayValue, fullName, statusTone } from "../../../utils/formatters";
import { printHtml } from "../../../utils/exportUtils";

const initialForm = { mode: "pin", patientPin: "", effYear: currentYear(), firstName: "", lastName: "", middleName: "", patientDob: "", consent: false };

function toneClasses(tone) {
  const map = {
    green: "bg-green-50 text-green-700 border-green-200",
    red: "bg-red-50 text-red-700 border-red-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
  };
  return map[tone] || map.slate;
}

function StatusPill({ value }) {
  const tone = statusTone(value);
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${toneClasses(tone)}`}>{displayValue(value, "—")}</span>;
}

function FieldRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 py-2 last:border-0">
      <span className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</span>
      <span className="text-sm text-slate-800 text-right">{value === undefined || value === null || value === "" ? <span className="text-slate-400">Not available</span> : value}</span>
    </div>
  );
}

function StageCard({ title, status, rows, note }) {
  const tone = statusTone(status);
  const icon = tone === "green" ? <CheckCircle2 size={18} className="text-green-600" /> : tone === "red" ? <XCircle size={18} className="text-red-600" /> : tone === "amber" ? <Clock size={18} className="text-amber-600" /> : <Info size={18} className="text-slate-500" />;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="mt-0.5">{icon}</div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            <p className="mt-0.5 text-xs text-slate-500">Service 02 validation stage</p>
          </div>
        </div>
        <StatusPill value={status} />
      </div>
      <div className="mt-4 space-y-0">
        {rows.map((r) => <FieldRow key={r.label} label={r.label} value={r.value} />)}
      </div>
      {note && <p className="mt-3 rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600">{note}</p>}
    </div>
  );
}

export default function PrimaryCareValidatorPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [showRaw, setShowRaw] = useState(false);

  const onChange = (key, value) => {
    setForm((p) => ({ ...p, [key]: key === "patientPin" ? normalizePin(value) : value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const buildPayload = (normalized) => {
    const payload = { eff_year: normalized.effYear || currentYear(), consent: normalized.consent };
    if (normalized.patientPin) {
      payload.patient_pin = normalized.patientPin;
      payload.first_name = ""; payload.last_name = ""; payload.middle_name = ""; payload.patient_dob = "";
    } else {
      payload.patient_pin = "";
      payload.first_name = normalized.firstName;
      payload.last_name = normalized.lastName;
      payload.middle_name = normalized.middleName;
      payload.patient_dob = normalized.patientDob;
    }
    return payload;
  };

  const runSearch = async (payloadOverride) => {
    const source = payloadOverride || form;
    const validation = payloadOverride ? { valid: true, errors: {}, normalized: {
      patientPin: source.patient_pin || "", effYear: source.eff_year || "", firstName: source.first_name || "", lastName: source.last_name || "", middleName: source.middle_name || "", patientDob: source.patient_dob || "", consent: !!source.consent
    }} : validateValidatorForm(form);
    if (!validation.valid) { setErrors(validation.errors); return; }
    setErrors({});
    setApiError(null);
    setLoading(true);
    try {
      const payload = payloadOverride || buildPayload(validation.normalized);
      const res = await validateBeneficiary(payload);
      setResult(res);
    } catch (err) {
      setResult(null);
      setApiError(err.api || { status: "error", code: 500, message: err.message || "Unexpected error.", errors: [] });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => { e.preventDefault(); runSearch(); };
  const onClear = () => { setForm(initialForm); setErrors({}); setResult(null); setApiError(null); setShowRaw(false); };
  const onRefresh = () => { if (result?.data) { runSearch({ patient_pin: result.data.patient_pin, eff_year: result.data.eff_year, first_name: "", last_name: "", middle_name: "", patient_dob: "", consent: true }); } };

  const data = result?.data;
  const hasIdentity = !!(data && (data.patient_lname || data.patient_fname || data.patient_dob || data.selection?.status === "ASSIGNED"));

  const summary = useMemo(() => {
    if (!data) return null;
    const stages = [
      { name: "PCU Verification", done: data.pcu?.status === "VERIFIED" },
      { name: "YAKAP Selection", done: data.selection?.status === "ASSIGNED" },
      { name: "FPE", done: data.fpe?.status === "Y" },
      { name: "Empanelment", done: data.empanelment?.status === "Y" },
      { name: "Consultation", done: data.consultation?.status === "Y" },
    ];
    return { stages, done: stages.filter((s) => s.done).length, total: stages.length };
  }, [data]);

  const handlePrint = () => {
    if (!data) return;
    const rows = (label, value) => `<tr><th>${label}</th><td>${value ?? "Not available"}</td></tr>`;
    const identity = hasIdentity ? `
      ${rows("PhilHealth PIN", data.patient_pin)}${rows("Last Name", data.patient_lname)}${rows("First Name", data.patient_fname)}${rows("Middle Name", data.patient_mname)}${rows("Extension", data.patient_extname)}${rows("Date of Birth", data.patient_dob)}
    ` : `${rows("PhilHealth PIN", data.patient_pin)}<tr><td colspan="2">Identity fields withheld because beneficiary is not assigned to the facility (per API behavior).</td></tr>`;
    const html = `
      <h1>Primary Care Validator Summary</h1>
      <p>Service 02 – PCAPI YAKAP v2.0 (Frontend mock result)</p>
      <div class="meta"><span class="badge">Request ID: ${result.request_id || "N/A"}</span> <span class="badge">Eff. Year: ${data.eff_year || ""}</span> <span class="badge">Accre No.: ${data.accre_no || ""}</span></div>
      ${data.message ? `<p><strong>Message:</strong> ${data.message}</p>` : ""}
      <h2 style="font-size:14px;margin:16px 0 8px;">Beneficiary Information</h2>
      <table>${identity}</table>
      <h2 style="font-size:14px;margin:16px 0 8px;">Validation Stages</h2>
      <table><thead><tr><th>Stage</th><th>Status</th><th>Details</th></tr></thead><tbody>
        <tr><td>PCU Verification</td><td>${data.pcu?.status || ""}</td><td>Latest Date: ${data.pcu?.latest_date || "Not available"}; Txn: ${data.pcu?.transaction_no || "Not available"}</td></tr>
        <tr><td>YAKAP Selection</td><td>${data.selection?.status || ""}</td><td>Date: ${data.selection?.date || "Not available"}; Txn: ${data.selection?.transaction_no || "Not available"}</td></tr>
        <tr><td>FPE</td><td>${data.fpe?.status || ""}</td><td>Date: ${data.fpe?.date || "Not available"}; Txn: ${data.fpe?.transaction_no || "Not available"}; Upload: ${data.fpe?.upload_transaction_no || "Not available"}</td></tr>
        <tr><td>Empanelment</td><td>${data.empanelment?.status || ""}</td><td>Date: ${data.empanelment?.date || "Not available"}; Txn: ${data.empanelment?.transaction_no || "Not available"}</td></tr>
        <tr><td>Consultation</td><td>${data.consultation?.status || ""}</td><td>Date: ${data.consultation?.date || "Not available"}; Txn: ${data.consultation?.transaction_no || "Not available"}; Upload: ${data.consultation?.upload_transaction_no || "Not available"}</td></tr>
      </tbody></table>
      <p style="margin-top:16px;font-size:11px;color:#64748b;">Generated from frontend mock validation. No real PCAPI transaction was performed.</p>`;
    printHtml("Primary Care Validator Summary", html);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Service 02" title="Primary Care Validator" description="Check a beneficiary's current YAKAP standing across PCU Verification, Selection, FPE, Empanelment, and Consultation before transacting." actions={<Badge tone="blue">PCAPI-aligned (mock)</Badge>} />

      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-blue-700" />
            <h2 className="text-base font-semibold text-slate-900">Beneficiary Lookup</h2>
          </div>
          <p className="mt-1 text-sm text-slate-500">Search by PhilHealth PIN or by beneficiary name and birth date. Consent is required.</p>

          <div className="mt-4 flex gap-2 rounded-lg bg-slate-100 p-1">
            {["pin", "name"].map((mode) => (
              <button key={mode} type="button" onClick={() => onChange("mode", mode)} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium ${form.mode === mode ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
                {mode === "pin" ? "By PhilHealth PIN" : "By Name & DOB"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            {form.mode === "pin" ? (
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">PhilHealth Identification Number (PIN) <span className="text-red-500">*</span></label>
                <input value={form.patientPin} onChange={(e) => onChange("patientPin", e.target.value)} inputMode="numeric" maxLength={12} placeholder="12-digit PIN (e.g. 123456789012)" className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-100 ${errors.patientPin ? "border-red-300" : "border-slate-300 focus:border-blue-500"}`} />
                <div className="mt-1 flex justify-between text-xs text-slate-500"><span>{errors.patientPin ? <span className="text-red-600">{errors.patientPin}</span> : "Exactly 12 digits, no separators."}</span><span>{form.patientPin.length}/12</span></div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">First Name <span className="text-red-500">*</span></label>
                  <input value={form.firstName} onChange={(e) => onChange("firstName", e.target.value)} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${errors.firstName ? "border-red-300" : "border-slate-300"}`} />
                  {errors.firstName && <p className="mt-1 text-xs text-red-600">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Last Name <span className="text-red-500">*</span></label>
                  <input value={form.lastName} onChange={(e) => onChange("lastName", e.target.value)} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${errors.lastName ? "border-red-300" : "border-slate-300"}`} />
                  {errors.lastName && <p className="mt-1 text-xs text-red-600">{errors.lastName}</p>}
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Middle Name <span className="text-slate-400">(optional)</span></label>
                  <input value={form.middleName} onChange={(e) => onChange("middleName", e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm" placeholder="Helps disambiguate matches" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Date of Birth <span className="text-red-500">*</span></label>
                  <input value={form.patientDob} onChange={(e) => onChange("patientDob", e.target.value)} placeholder="MM/DD/YYYY" className={`w-full rounded-lg border px-3 py-2.5 text-sm ${errors.patientDob ? "border-red-300" : "border-slate-300"}`} />
                  {errors.patientDob ? <p className="mt-1 text-xs text-red-600">{errors.patientDob}</p> : <p className="mt-1 text-xs text-slate-500">Format: MM/DD/YYYY</p>}
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Effectivity Year</label>
              <input value={form.effYear} onChange={(e) => onChange("effYear", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder={currentYear()} maxLength={4} className={`w-full rounded-lg border px-3 py-2.5 text-sm ${errors.effYear ? "border-red-300" : "border-slate-300"}`} />
              {errors.effYear ? <p className="mt-1 text-xs text-red-600">{errors.effYear}</p> : <p className="mt-1 text-xs text-slate-500">Four-digit year. Leave blank to use the current year ({currentYear()}).</p>}
            </div>

            <div className={`rounded-lg border px-3 py-3 ${errors.consent ? "border-red-200 bg-red-50" : "border-slate-200 bg-slate-50"}`}>
              <label className="flex items-start gap-3 text-sm text-slate-700">
                <input type="checkbox" checked={form.consent} onChange={(e) => onChange("consent", e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600" />
                <span>
                  <span className="font-medium">Patient consent obtained</span> <span className="text-red-500">*</span>
                  <span className="mt-1 block text-xs text-slate-500">I attest that the patient's explicit consent was obtained before this request (PCAPI requirement).</span>
                </span>
              </label>
              {errors.consent && <p className="mt-2 text-xs text-red-600">{errors.consent}</p>}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={loading} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-70">
                <Search size={16} /> {loading ? "Validating..." : "Validate Beneficiary"}
              </button>
              <button type="button" onClick={onClear} className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <RotateCcw size={16} /> Clear
              </button>
            </div>
          </form>

          <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 px-3 py-3 text-xs text-blue-800">
            <p className="font-medium">Demo cases (mock frontend)</p>
            <p className="mt-1">PIN <span className="font-mono">123456789012</span> (ASSIGNED, full record). PIN <span className="font-mono">109876543210</span> (TRANSFERRED, identity withheld). PIN <span className="font-mono">999900001111</span> (deceased). Name: MARIA DELA CRUZ / 07/04/2009.</p>
          </div>
        </div>

        <div className="space-y-4">
          {apiError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <div className="flex items-start gap-3">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Unable to complete validation</p>
                  <p className="mt-1">{apiError.message}</p>
                  <p className="mt-2 text-xs text-red-700">Code: {apiError.code} {apiError.errors?.[0]?.issue ? `• ${apiError.errors[0].issue}` : ""} {apiError.request_id ? `• Request ID: ${apiError.request_id}` : ""}</p>
                </div>
              </div>
            </div>
          )}

          {!result && !apiError && !loading && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
              <ShieldCheck size={28} className="mx-auto text-slate-400" />
              <h3 className="mt-3 text-base font-semibold text-slate-900">No validation result yet</h3>
              <p className="mt-1 text-sm text-slate-500">Submit a beneficiary lookup to view PCU, Selection, FPE, Empanelment, and Consultation status.</p>
            </div>
          )}

          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-blue-200 border-t-blue-700" />
              <p className="mt-3 text-sm font-medium text-slate-700">Checking beneficiary status...</p>
              <p className="mt-1 text-xs text-slate-500">Simulating Primary Care Validator request.</p>
            </div>
          )}

          {data && (
            <>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-slate-900">Validation Result</h2>
                      <Badge tone="green">Success</Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-500">Request ID: <span className="font-mono text-slate-700">{result.request_id}</span></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={onClear} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><RotateCcw size={14} />Search another beneficiary</button>
                    <button type="button" onClick={onRefresh} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><RefreshCw size={14} />Refresh validation</button>
                    <button type="button" onClick={handlePrint} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Printer size={14} />Print summary</button>
                    <button type="button" onClick={() => setShowRaw((v) => !v)} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Info size={14} />{showRaw ? "Hide" : "View"} transaction details</button>
                  </div>
                </div>

                {data.message && (
                  <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                    <Info size={16} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">Informational message</p>
                      <p>{data.message}</p>
                      <p className="mt-1 text-xs">Identity fields may be omitted when the beneficiary is not assigned to your facility. This is not an API failure.</p>
                    </div>
                  </div>
                )}

                <div className="mt-4 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-lg bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold text-slate-900">Beneficiary Information</h3>
                    <div className="mt-3">
                      <FieldRow label="PhilHealth PIN" value={data.patient_pin} />
                      <FieldRow label="Last Name" value={hasIdentity ? data.patient_lname : undefined} />
                      <FieldRow label="First Name" value={hasIdentity ? data.patient_fname : undefined} />
                      <FieldRow label="Middle Name" value={hasIdentity ? data.patient_mname : undefined} />
                      <FieldRow label="Extension" value={hasIdentity ? data.patient_extname : undefined} />
                      <FieldRow label="Date of Birth" value={hasIdentity ? data.patient_dob : undefined} />
                      <FieldRow label="Accreditation No." value={data.accre_no} />
                      <FieldRow label="Effectivity Year" value={data.eff_year} />
                    </div>
                    {!hasIdentity && <p className="mt-3 text-xs text-slate-500">Identity fields are shown only when <span className="font-medium">selection.status = ASSIGNED</span> at the current facility.</p>}
                  </div>
                  <div className="rounded-lg bg-slate-50 p-4">
                    <h3 className="text-sm font-semibold text-slate-900">Validation Summary</h3>
                    {summary && (
                      <>
                        <p className="mt-2 text-2xl font-bold text-slate-900">{summary.done}<span className="text-base font-medium text-slate-500"> / {summary.total} stages completed</span></p>
                        <div className="mt-3 space-y-2">
                          {summary.stages.map((s) => (
                            <div key={s.name} className="flex items-center justify-between rounded-md bg-white px-3 py-2 text-sm border border-slate-200">
                              <span className="text-slate-700">{s.name}</span>
                              <span className={s.done ? "font-medium text-green-700" : "font-medium text-slate-500"}>{s.done ? "Completed" : "Pending / Not completed"}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <StageCard title="PCU Verification" status={data.pcu?.status} rows={[
                  { label: "Verification Status", value: data.pcu?.status },
                  { label: "Latest Verification Date", value: data.pcu?.latest_date },
                  { label: "PCU Transaction Number", value: data.pcu?.transaction_no },
                ]} note={data.pcu?.status === "UNVERIFIED" ? "No PCU attempt with a result code is on record. Date and transaction number are omitted." : undefined} />

                <StageCard title="YAKAP Selection" status={data.selection?.status} rows={[
                  { label: "Selection Status", value: data.selection?.status },
                  { label: "Selection Date", value: data.selection?.date },
                  { label: "Selection Transaction Number", value: data.selection?.transaction_no },
                ]} note={data.selection?.status === "NOT_ASSIGNED" ? "No Selection record. Transaction number and date are omitted." : data.selection?.status === "TRANSFERRED" ? "A transfer is recorded; the date shown is the transfer date." : undefined} />

                <StageCard title="First Patient Encounter (FPE)" status={data.fpe?.status} rows={[
                  { label: "FPE Status", value: data.fpe?.status },
                  { label: "FPE Date", value: data.fpe?.date },
                  { label: "FPE Transaction Number", value: data.fpe?.transaction_no },
                  { label: "FPE Upload Transaction Number", value: data.fpe?.upload_transaction_no },
                ]} note={data.fpe?.status === "N" ? "No accepted FPE exists for the selected effectivity year. This is not an error." : undefined} />

                <StageCard title="Empanelment" status={data.empanelment?.status} rows={[
                  { label: "Empanelment Status", value: data.empanelment?.status },
                  { label: "Empanelment Date", value: data.empanelment?.date },
                  { label: "Empanelment Transaction Number", value: data.empanelment?.transaction_no },
                ]} note={data.empanelment?.status === "N" ? "Mutual Care Agreement not recorded for the selected effectivity year." : undefined} />

                <StageCard title="Consultation" status={data.consultation?.status} rows={[
                  { label: "Consultation Status", value: data.consultation?.status },
                  { label: "Latest Consultation Date", value: data.consultation?.date },
                  { label: "Consultation Transaction Number", value: data.consultation?.transaction_no },
                  { label: "Consultation Upload Transaction Number", value: data.consultation?.upload_transaction_no },
                ]} note={data.consultation?.status === "Y" ? "Latest consultation is determined by consultation_date (and later consultation_time when dates match)." : "No accepted consultation exists for the selected effectivity year."} />
              </div>

              {showRaw && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-900">Transaction / Response Details (mock)</h3>
                  <p className="mt-1 text-xs text-slate-500">Frontend mock response structure aligned to Service 02. No real PCAPI call was made.</p>
                  <pre className="mt-3 overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">{JSON.stringify(result, null, 2)}</pre>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
