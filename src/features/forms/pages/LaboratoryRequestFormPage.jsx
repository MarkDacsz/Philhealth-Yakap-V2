import { useMemo, useState } from "react";
import { Search, Plus, X, RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";
import { laboratoryCatalog, imagingCatalog } from "../../consultation/data/diagnosticCatalogs";

function RecommendationRow({ title, value, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-t border-slate-100 py-3 sm:grid-cols-[minmax(0,1fr)_1fr_1fr] sm:items-center">
      <span className="text-sm text-slate-700">{title}</span>
      <fieldset>
        <legend className="mb-1 text-xs font-medium text-slate-500">Doctor recommendation</legend>
        <div className="flex flex-wrap gap-3">
          {["Yes", "No"].map((option) => (
            <label key={option} className="flex items-center gap-1 text-xs text-slate-600">
              <input type="radio" name={`${title}-doctor`} checked={value?.doctor === option} onChange={() => onChange({ ...value, doctor: option })} className="h-4 w-4 border-slate-300 text-blue-600" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-1 text-xs font-medium text-slate-500">Client</legend>
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-1 text-xs text-slate-600">
            <input type="radio" name={`${title}-client`} checked={value?.client === "Refuse"} onChange={() => onChange({ ...value, client: "Refuse" })} className="h-4 w-4 border-slate-300 text-blue-600" />
            Refuse
          </label>
        </div>
      </fieldset>
    </div>
  );
}

function DiagnosticSection({ label, catalog, selected, setSelected, other, setOther, responses, setResponses }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => catalog.filter((i) => i.toLowerCase().includes(q.toLowerCase()) && !selected.includes(i)), [catalog, q, selected]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-slate-900">*{label} (Select at least one)</h3>
      <p className="mt-1 text-sm text-slate-500">Select services from the catalog. Only selected services appear in this form.</p>
      <div className="relative mt-3">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <Input className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${label.toLowerCase()} services...`} />
        {q && (
          <div className="absolute z-20 mt-1 max-h-48 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
            {filtered.length ? filtered.map((item) => (
              <button type="button" key={item} onMouseDown={(e) => e.preventDefault()} onClick={() => { setSelected([...selected, item]); setQ(""); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-blue-50">
                <Plus className="h-4 w-4 text-blue-600" />{item}
              </button>
            )) : <p className="px-3 py-2 text-sm text-slate-500">No match.</p>}
          </div>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {selected.map((item) => (
          <span key={item} className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800">
            {item}
            <button type="button" onClick={() => { setSelected(selected.filter((x) => x !== item)); setResponses((prev) => { const next = { ...prev }; delete next[item]; return next; }); }}>
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        ))}
      </div>
      <div className="mt-3">
        {selected.map((item) => (
          <RecommendationRow key={item} title={item} value={responses[item]} onChange={(value) => setResponses((prev) => ({ ...prev, [item]: value }))} />
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-slate-50 p-3">
        <label className="block text-sm font-medium text-slate-700">Not on the listed services</label>
        <Input className="mt-2" value={other} onChange={(e) => setOther(e.target.value)} placeholder={`Enter other ${label.toLowerCase()} service`} />
        {other.trim() && (
          <div className="mt-2">
            <RecommendationRow title={`Other: ${other}`} value={responses[`Other: ${other}`]} onChange={(value) => setResponses((prev) => ({ ...prev, [`Other: ${other}`]: value }))} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function LaboratoryRequestFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState(commonInitialValues);
  const [lab, setLab] = useState([]);
  const [img, setImg] = useState([]);
  const [labOther, setLabOther] = useState("");
  const [imgOther, setImgOther] = useState("");
  const [responses, setResponses] = useState({});

  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const doReset = () => { reset(); setLab([]); setImg([]); setLabOther(""); setImgOther(""); setResponses({}); setSubmitted(false); };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Laboratory Request Form" description="Diagnostic request form for laboratory and imaging services (based on FINAL Annex of Laboratory Request Form)." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <div className="space-y-5">
          <div>
            <p className="text-sm font-medium text-blue-700">General Form</p>
            <h2 className="text-xl font-bold text-slate-900">Diagnostic Request Form</h2>
            <p className="mt-1 text-sm text-slate-500">Select laboratory and/or imaging services. Record doctor recommendation and client response.</p>
          </div>
          <DiagnosticSection label="Laboratory" catalog={laboratoryCatalog} selected={lab} setSelected={setLab} other={labOther} setOther={setLabOther} responses={responses} setResponses={setResponses} />
          <DiagnosticSection label="Imaging" catalog={imagingCatalog} selected={img} setSelected={setImg} other={imgOther} setOther={setImgOther} responses={responses} setResponses={setResponses} />
        </div>

        <SignatoryBlock values={values} onChange={setField} />
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={doReset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
