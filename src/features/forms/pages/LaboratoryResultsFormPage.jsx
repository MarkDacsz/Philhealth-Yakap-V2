import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

function StatusRow({ prefix, values, setField }) {
  const v = (k) => values[`${prefix}_${k}`] ?? "";
  const s = (k, val) => setField(`${prefix}_${k}`, val);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Field label="Status">
        <Select value={v("status")} onChange={(e)=>s("status", e.target.value)}>
          <option value="">Select</option>
          <option>Done</option><option>Not yet done</option><option>Deferred</option><option>Waived</option>
        </Select>
      </Field>
      <Field label="Laboratory/Image Done">
        <Select value={v("location")} onChange={(e)=>s("location", e.target.value)}>
          <option value="">Select</option>
          <option>Done within the facility</option><option>Done outside the facility</option>
        </Select>
      </Field>
      <Field label="Date of Examination">
        <Input type="date" value={v("date")} onChange={(e)=>s("date", e.target.value)} />
      </Field>
      <Field label="Remarks / Result summary">
        <Input value={v("remarks")} onChange={(e)=>s("remarks", e.target.value)} />
      </Field>
    </div>
  );
}

function TestCard({ title, prefix, values, setField, children }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <div className="mt-3 space-y-4">
        <StatusRow prefix={prefix} values={values} setField={setField} />
        {children && <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">{children}</div>}
      </div>
    </div>
  );
}

function NumField({ label, prefix, name, values, setField, placeholder="" }) {
  return <Field label={label}><Input value={values[`${prefix}_${name}`] ?? ""} onChange={(e)=>setField(`${prefix}_${name}`, e.target.value)} placeholder={placeholder} /></Field>;
}
function SelField({ label, prefix, name, values, setField, options }) {
  return <Field label={label}><Select value={values[`${prefix}_${name}`] ?? ""} onChange={(e)=>setField(`${prefix}_${name}`, e.target.value)}><option value="">Select</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</Select></Field>;
}

export default function LaboratoryResultsFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    ...commonInitialValues,
    hasResults: "",
  });
  function onSubmit(e){ e.preventDefault(); setSubmitted(true); window.scrollTo({top:0,behavior:"smooth"}); }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Diagnostic Results Form (Laboratory Results)" description="Record laboratory and imaging results. Fill in available test results; leave unavailable sections blank." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Laboratory results" description="Select result availability and complete applicable test sections.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <Field label="Overall results availability" className="max-w-sm">
              <Select value={values.hasResults} onChange={(e)=>setField("hasResults", e.target.value)}>
                <option value="">Select</option>
                <option value="yes">Yes, with results</option>
                <option value="no">No Available Results / Not Applicable</option>
              </Select>
            </Field>

            <TestCard title="Complete Blood Count (with Platelet Count and/or Blood Typing)" prefix="cbc" values={values} setField={setField}>
              <NumField label="Hemoglobin (g/dL)" prefix="cbc" name="hgb" values={values} setField={setField} />
              <NumField label="Hematocrit (%)" prefix="cbc" name="hct" values={values} setField={setField} />
              <NumField label="WBC (x10^9/L)" prefix="cbc" name="wbc" values={values} setField={setField} />
              <NumField label="RBC (x10^12/L)" prefix="cbc" name="rbc" values={values} setField={setField} />
              <NumField label="Platelet Count (x10^9/L)" prefix="cbc" name="platelet" values={values} setField={setField} />
              <NumField label="MCH (pg)" prefix="cbc" name="mch" values={values} setField={setField} />
              <NumField label="MCHC" prefix="cbc" name="mchc" values={values} setField={setField} />
              <NumField label="MCV (fL)" prefix="cbc" name="mcv" values={values} setField={setField} />
              <NumField label="Neutrophils (%)" prefix="cbc" name="neutrophils" values={values} setField={setField} />
              <NumField label="Lymphocytes (%)" prefix="cbc" name="lymphocytes" values={values} setField={setField} />
              <NumField label="Monocytes (%)" prefix="cbc" name="monocytes" values={values} setField={setField} />
              <NumField label="Eosinophils (%)" prefix="cbc" name="eosinophils" values={values} setField={setField} />
              <NumField label="Basophils (%)" prefix="cbc" name="basophils" values={values} setField={setField} />
              <NumField label="Blood Type" prefix="cbc" name="bloodType" values={values} setField={setField} />
            </TestCard>

            <TestCard title="Urine HCG Pregnancy Test" prefix="hcg" values={values} setField={setField}>
              <SelField label="Result" prefix="hcg" name="result" values={values} setField={setField} options={["Positive","Negative","Invalid"]} />
            </TestCard>

            <TestCard title="Urinalysis" prefix="ua" values={values} setField={setField}>
              <NumField label="Color" prefix="ua" name="color" values={values} setField={setField} />
              <NumField label="Appearance" prefix="ua" name="appearance" values={values} setField={setField} />
              <NumField label="Specific Gravity" prefix="ua" name="sg" values={values} setField={setField} />
              <NumField label="pH" prefix="ua" name="ph" values={values} setField={setField} />
              <NumField label="Protein/Albumin" prefix="ua" name="protein" values={values} setField={setField} />
              <NumField label="Glucose" prefix="ua" name="glucose" values={values} setField={setField} />
              <NumField label="Ketones" prefix="ua" name="ketones" values={values} setField={setField} />
              <NumField label="Blood" prefix="ua" name="blood" values={values} setField={setField} />
              <NumField label="Leukocytes" prefix="ua" name="leukocytes" values={values} setField={setField} />
              <NumField label="Nitrite" prefix="ua" name="nitrite" values={values} setField={setField} />
              <NumField label="Bilirubin" prefix="ua" name="bilirubin" values={values} setField={setField} />
              <NumField label="Urobilinogen" prefix="ua" name="urobilinogen" values={values} setField={setField} />
              <NumField label="RBC /hpf" prefix="ua" name="rbc" values={values} setField={setField} />
              <NumField label="WBC /hpf" prefix="ua" name="pus" values={values} setField={setField} />
              <NumField label="Epithelial Cells" prefix="ua" name="epithelial" values={values} setField={setField} />
              <NumField label="Bacteria" prefix="ua" name="bacteria" values={values} setField={setField} />
            </TestCard>

            <TestCard title="Urinary Albumin-Creatinine Ratio via Dipstick Test" prefix="uacr" values={values} setField={setField}>
              <NumField label="Urinary albumin (mg/dL)" prefix="uacr" name="albumin" values={values} setField={setField} />
              <NumField label="Urinary Creatinine" prefix="uacr" name="creatinine" values={values} setField={setField} />
              <NumField label="UACR (mg/g)" prefix="uacr" name="ratio" values={values} setField={setField} />
              <NumField label="Interpretation" prefix="uacr" name="interpretation" values={values} setField={setField} />
            </TestCard>

            <TestCard title="Hepatitis B Surface Antigen (HBsAg) Test" prefix="hbsag" values={values} setField={setField}>
              <SelField label="Result" prefix="hbsag" name="result" values={values} setField={setField} options={["Non-Reactive/Negative","Reactive/Positive","Invalid or indeterminate"]} />
            </TestCard>
            <TestCard title="HIV Rapid Diagnostic Test" prefix="hiv" values={values} setField={setField}>
              <SelField label="Result" prefix="hiv" name="result" values={values} setField={setField} options={["Non-Reactive/Negative","Reactive/Positive","Invalid or indeterminate"]} />
            </TestCard>
            <TestCard title="Rapid Plasma Reagin (RPR)" prefix="rpr" values={values} setField={setField}>
              <SelField label="Result" prefix="rpr" name="result" values={values} setField={setField} options={["Non-Reactive/Negative","Reactive/Positive","Invalid or indeterminate"]} />
            </TestCard>
            <TestCard title="VDRL (Venereal Disease Research Laboratory)" prefix="vdrl" values={values} setField={setField}>
              <SelField label="Result" prefix="vdrl" name="result" values={values} setField={setField} options={["Non-Reactive/Negative","Reactive/Positive","Invalid or indeterminate"]} />
            </TestCard>
            <TestCard title="Blood Smear Microscopy for Malaria" prefix="malariaSmear" values={values} setField={setField}>
              <SelField label="Result" prefix="malariaSmear" name="result" values={values} setField={setField} options={["No Malarial parasites detected","Positive for Plasmodium Falciparum parasites","Positive for Plasmodium Vivax parasites","Positive for other Plasmodium sp. parasites"]} />
            </TestCard>
            <TestCard title="Rapid Diagnostic Test (RDT) for Malaria" prefix="malariaRdt" values={values} setField={setField}>
              <SelField label="Result" prefix="malariaRdt" name="result" values={values} setField={setField} options={["Negative","Positive","Invalid or indeterminate"]} />
            </TestCard>
            <TestCard title="Rapid Blood Test using Filariasis Test Strip" prefix="filariaStrip" values={values} setField={setField}>
              <SelField label="Result" prefix="filariaStrip" name="result" values={values} setField={setField} options={["Negative","Positive","Invalid Test Result"]} />
            </TestCard>
            <TestCard title="Blood Smear Microscopy for Filariasis" prefix="filariaSmear" values={values} setField={setField}>
              <NumField label="Result / Findings" prefix="filariaSmear" name="result" values={values} setField={setField} placeholder="No parasites detected / With findings" />
            </TestCard>

            <TestCard title="Fasting Blood Sugar (FBS)" prefix="fbs" values={values} setField={setField}>
              <NumField label="Result" prefix="fbs" name="result" values={values} setField={setField} />
              <SelField label="Unit" prefix="fbs" name="unit" values={values} setField={setField} options={["mg/dL","mmol/L"]} />
              <NumField label="Interpretation" prefix="fbs" name="interpretation" values={values} setField={setField} />
            </TestCard>
            <TestCard title="HbA1C" prefix="hba1c" values={values} setField={setField}>
              <NumField label="Result (%)" prefix="hba1c" name="result" values={values} setField={setField} />
              <NumField label="Interpretation" prefix="hba1c" name="interpretation" values={values} setField={setField} />
            </TestCard>
            <TestCard title="Oral Glucose Tolerance Test (OGTT)" prefix="ogtt" values={values} setField={setField}>
              <NumField label="Fasting" prefix="ogtt" name="fasting" values={values} setField={setField} />
              <NumField label="OGTT (1 hour)" prefix="ogtt" name="oneHour" values={values} setField={setField} />
              <NumField label="OGTT (2 hours)" prefix="ogtt" name="twoHour" values={values} setField={setField} />
              <NumField label="Interpretation" prefix="ogtt" name="interpretation" values={values} setField={setField} />
            </TestCard>

            <TestCard title="Fecalysis" prefix="fecalysis" values={values} setField={setField}>
              <NumField label="Color" prefix="fecalysis" name="color" values={values} setField={setField} />
              <NumField label="Consistency" prefix="fecalysis" name="consistency" values={values} setField={setField} />
              <NumField label="RBC /hpf" prefix="fecalysis" name="rbc" values={values} setField={setField} />
              <NumField label="Pus Cells /hpf" prefix="fecalysis" name="pus" values={values} setField={setField} />
              <NumField label="Ova/Parasite" prefix="fecalysis" name="ova" values={values} setField={setField} />
              <NumField label="Fat Globules /lpf" prefix="fecalysis" name="fat" values={values} setField={setField} />
              <NumField label="Bacteria /hpf" prefix="fecalysis" name="bacteria" values={values} setField={setField} />
              <NumField label="Others" prefix="fecalysis" name="others" values={values} setField={setField} />
            </TestCard>
            <TestCard title="Fecalysis using Kato-Katz Technique" prefix="kato" values={values} setField={setField}>
              <NumField label="Ascaris lumbricoides EPG" prefix="kato" name="ascaris" values={values} setField={setField} />
              <NumField label="Trichuris trichiura EPG" prefix="kato" name="trichuris" values={values} setField={setField} />
              <NumField label="Hookworm EPG" prefix="kato" name="hookworm" values={values} setField={setField} />
              <NumField label="Schistosoma mansoni EPG" prefix="kato" name="schistosoma" values={values} setField={setField} />
              <SelField label="Intensity" prefix="kato" name="intensity" values={values} setField={setField} options={["Light","Moderate","Heavy","Not Applicable"]} />
            </TestCard>
            <TestCard title="Fecal Occult Blood Test (gFOBT)" prefix="gfobt" values={values} setField={setField}>
              <SelField label="Result" prefix="gfobt" name="result" values={values} setField={setField} options={["Positive","Negative","Invalid"]} />
            </TestCard>
            <TestCard title="Fecal Immunochemical Test (FIT)" prefix="fit" values={values} setField={setField}>
              <SelField label="Result" prefix="fit" name="result" values={values} setField={setField} options={["Positive","Negative","Invalid"]} />
            </TestCard>

            <TestCard title="Lipid Profile" prefix="lipid" values={values} setField={setField}>
              <NumField label="Total Cholesterol" prefix="lipid" name="total" values={values} setField={setField} />
              <NumField label="Triglycerides" prefix="lipid" name="triglycerides" values={values} setField={setField} />
              <NumField label="HDL" prefix="lipid" name="hdl" values={values} setField={setField} />
              <NumField label="LDL" prefix="lipid" name="ldl" values={values} setField={setField} />
              <NumField label="VLDL" prefix="lipid" name="vldl" values={values} setField={setField} />
            </TestCard>
            <TestCard title="Alpha Fetoprotein (AFP)" prefix="afp" values={values} setField={setField}><NumField label="Result (ng/mL)" prefix="afp" name="result" values={values} setField={setField} /></TestCard>
            <TestCard title="Alanine Aminotransferase (ALT)/SGPT" prefix="alt" values={values} setField={setField}><NumField label="Result (U/L)" prefix="alt" name="result" values={values} setField={setField} /></TestCard>
            <TestCard title="Aspartate Aminotransferase (AST)/SGOT" prefix="ast" values={values} setField={setField}><NumField label="Result (U/L)" prefix="ast" name="result" values={values} setField={setField} /></TestCard>
            <TestCard title="Serum Creatinine" prefix="creatinine" values={values} setField={setField}><NumField label="Result" prefix="creatinine" name="result" values={values} setField={setField} placeholder="mg/dL or µmol/L" /></TestCard>
            <TestCard title="Pap Smear Cytology (Cervical)" prefix="pap" values={values} setField={setField}><NumField label="Findings" prefix="pap" name="findings" values={values} setField={setField} /></TestCard>
            <TestCard title="Visual Inspection with Acetic Acid (VIA)" prefix="via" values={values} setField={setField}>
              <NumField label="Findings" prefix="via" name="findings" values={values} setField={setField} />
              <SelField label="Impression" prefix="via" name="impression" values={values} setField={setField} options={["VIA negative","VIA positive"]} />
              <NumField label="Recommendation" prefix="via" name="recommendation" values={values} setField={setField} />
            </TestCard>
            <TestCard title="Sputum Smear Microscopy" prefix="sputum" values={values} setField={setField}><NumField label="Result / Findings" prefix="sputum" name="result" values={values} setField={setField} /></TestCard>
            <TestCard title="Alkaline Phosphatase (ALP)" prefix="alp" values={values} setField={setField}><NumField label="Result" prefix="alp" name="result" values={values} setField={setField} placeholder="U/L or IU/L" /></TestCard>
            <TestCard title="Serum Albumin" prefix="albumin" values={values} setField={setField}><NumField label="Result" prefix="albumin" name="result" values={values} setField={setField} placeholder="g/dL or g/L" /></TestCard>
            <TestCard title="Serum Electrolytes (Sodium, Potassium, Chloride, Calcium, Phosphorus)" prefix="electrolytes" values={values} setField={setField}>
              <NumField label="Sodium (Na+)" prefix="electrolytes" name="na" values={values} setField={setField} />
              <NumField label="Potassium (K+)" prefix="electrolytes" name="k" values={values} setField={setField} />
              <NumField label="Chloride (Cl-)" prefix="electrolytes" name="cl" values={values} setField={setField} />
              <NumField label="Calcium (Ca2+)" prefix="electrolytes" name="ca" values={values} setField={setField} />
              <NumField label="Phosphorus (PO4)" prefix="electrolytes" name="po4" values={values} setField={setField} />
            </TestCard>
          </div>
        </FormSection>

        <FormSection title="Imaging results" description="Record imaging exam results.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <TestCard title="Chest X-Ray (PA/AP/L/APL)" prefix="cxr" values={values} setField={setField}><NumField label="Impression" prefix="cxr" name="impression" values={values} setField={setField} /></TestCard>
            <TestCard title="Low Dose Chest CT Scan" prefix="ldct" values={values} setField={setField}><NumField label="Impression" prefix="ldct" name="impression" values={values} setField={setField} /></TestCard>
            <TestCard title="Breast Ultrasound" prefix="breastUs" values={values} setField={setField}><NumField label="Impression" prefix="breastUs" name="impression" values={values} setField={setField} /></TestCard>
            <TestCard title="Liver Ultrasound" prefix="liverUs" values={values} setField={setField}><NumField label="Impression" prefix="liverUs" name="impression" values={values} setField={setField} /></TestCard>
            <TestCard title="Ultrasound (Other)" prefix="usOther" values={values} setField={setField}>
              <NumField label="Specify ultrasound type" prefix="usOther" name="type" values={values} setField={setField} />
              <NumField label="Impression" prefix="usOther" name="impression" values={values} setField={setField} />
            </TestCard>
            <TestCard title="Mammography" prefix="mammo" values={values} setField={setField}>
              <NumField label="BIRADS (0-6)" prefix="mammo" name="birads" values={values} setField={setField} />
              <NumField label="Impression" prefix="mammo" name="impression" values={values} setField={setField} />
            </TestCard>
            <TestCard title="12-Lead ECG" prefix="ecg" values={values} setField={setField}>
              <NumField label="Atrial (R/min)" prefix="ecg" name="atrial" values={values} setField={setField} />
              <NumField label="Ventricular (R/min)" prefix="ecg" name="ventricular" values={values} setField={setField} />
              <NumField label="PR interval (sec)" prefix="ecg" name="pr" values={values} setField={setField} />
              <NumField label="QRS interval (sec)" prefix="ecg" name="qrs" values={values} setField={setField} />
              <NumField label="QTC (sec)" prefix="ecg" name="qtc" values={values} setField={setField} />
              <NumField label="Axis" prefix="ecg" name="axis" values={values} setField={setField} />
              <div className="md:col-span-2 xl:col-span-4"><Field label="Reading"><Textarea rows="2" value={values.ecg_reading ?? ""} onChange={(e)=>setField("ecg_reading", e.target.value)} /></Field></div>
            </TestCard>
            <TestCard title="Colonoscopy" prefix="colonoscopy" values={values} setField={setField}>
              <div className="md:col-span-2"><Field label="Findings"><Textarea rows="2" value={values.colonoscopy_findings ?? ""} onChange={(e)=>setField("colonoscopy_findings", e.target.value)} /></Field></div>
              <div className="md:col-span-2"><Field label="Recommendations"><Textarea rows="2" value={values.colonoscopy_reco ?? ""} onChange={(e)=>setField("colonoscopy_reco", e.target.value)} /></Field></div>
            </TestCard>
            <TestCard title="Spirometry" prefix="spirometry" values={values} setField={setField}>
              <div className="md:col-span-2"><Field label="Findings"><Textarea rows="2" value={values.spirometry_findings ?? ""} onChange={(e)=>setField("spirometry_findings", e.target.value)} /></Field></div>
              <div className="md:col-span-2"><Field label="Interpretation/Recommendations"><Textarea rows="2" value={values.spirometry_reco ?? ""} onChange={(e)=>setField("spirometry_reco", e.target.value)} /></Field></div>
            </TestCard>
            <TestCard title="Other Laboratory/Image Examination" prefix="otherExam" values={values} setField={setField}>
              <NumField label="Name of Laboratory/Image Examination" prefix="otherExam" name="name" values={values} setField={setField} />
              <div className="md:col-span-2 xl:col-span-3"><Field label="Findings / Results"><Textarea rows="2" value={values.otherExam_findings ?? ""} onChange={(e)=>setField("otherExam_findings", e.target.value)} /></Field></div>
            </TestCard>
          </div>
        </FormSection>

        <SignatoryBlock values={values} onChange={setField} />
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={reset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
