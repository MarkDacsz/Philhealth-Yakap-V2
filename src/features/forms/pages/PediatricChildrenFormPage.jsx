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

const vaxOptions = ["Complete","Incomplete","Not Given","Unrecalled"];
const routine = ["BCG","Hepatitis B Vaccine","Pentavalent vaccine (DPT-HiB-Hep B)","Inactivated Polio Vaccine","Oral Polio Vaccine","Measles Mumps Rubella Vaccine (MMR)","Pneumococcal Conjugate Vaccine (PCV)","Rotavirus","Inactivated Influenza Vaccine"];
const schoolAge = ["Hepatitis A Vaccine","Varicella","Typhoid","Japanese Encephalitis","Meningococcal","Measles-Rubella and Tetanus diphtheria (Mr-Td) or Measles only","Human Papillomavirus (HPV)","Inactivated Influenza Vaccine"];

function VaxRow({ label, name, values, setField }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-slate-100 py-2 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center">
      <span className="text-sm text-slate-700">{label}</span>
      <Select value={values[name] || ""} onChange={(e)=>setField(name,e.target.value)}><option value="">Select status</option>{vaxOptions.map(o=><option key={o} value={o}>{o}</option>)}</Select>
    </div>
  );
}

export default function PediatricChildrenFormPage() {
  const initial = { ...commonInitialValues, routineOverall:"", specialCovid:"", specialOther:"", specialOtherStatus:"", devNotes:"" };
  routine.forEach((_,i)=> initial[`routine_${i}`] = ""); schoolAge.forEach((_,i)=> initial[`school_${i}`] = "");
  const { values, setField, reset, submitted, setSubmitted } = useFormState(initial);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Assessment Form for Pediatric Patients (Children)" description="Immunization history and developmental milestones for pediatric patients." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Immunization history" description="Select at least one that applies. If unrecalled, administer age-appropriate vaccine as long as no contraindications are present/identified.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <Field label="Routine Childhood Immunization (overall status)" className="max-w-xl">
              <Select value={values.routineOverall} onChange={(e)=>setField("routineOverall",e.target.value)}><option value="">Select</option><option>Complete for Age</option><option>Incomplete vaccination</option><option>Needs catch-up for vaccination</option><option>Unrecalled vaccination</option></Select>
            </Field>
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-800">Routine Childhood Immunization (based on EPI)</p>
              {routine.map((label,i)=><VaxRow key={label} label={label} name={`routine_${i}`} values={values} setField={setField} />)}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-800">Immunization for Infants (&gt;1 y/o) and School-Age Children</p>
              {schoolAge.map((label,i)=><VaxRow key={label} label={label} name={`school_${i}`} values={values} setField={setField} />)}
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-slate-800">Special Risks Vaccination</p>
              <VaxRow label="COVID-19 vaccine" name="specialCovid" values={values} setField={setField} />
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <Field label="Others (not mentioned above, please specify)"><Input value={values.specialOther} onChange={(e)=>setField("specialOther",e.target.value)} /></Field>
                <Field label="Status"><Select value={values.specialOtherStatus} onChange={(e)=>setField("specialOtherStatus",e.target.value)}><option value="">Select status</option>{vaxOptions.map(o=><option key={o}>{o}</option>)}</Select></Field>
              </div>
            </div>
          </div>
        </FormSection>

        <FormSection title="Developmental milestones (danger signs) for ages 0 to 5 years old" description="Select applicable milestones during interview. Consider referral to a pediatric specialist if any danger signs are present.">
          <div className="md:col-span-2 xl:col-span-3 space-y-3">
            <p className="text-sm text-slate-600">Record milestone observations/danger signs by visit age (4 months, 6 months, 9 months, 12 months, 15 months, 18 months, 2 years, 2½ years, yearly up to 5 years old) covering Gross Motor, Fine Motor, Language, Cognitive, and Psychosocial domains.</p>
            <Field label="Developmental milestone notes / danger signs observed" className="md:col-span-2 xl:col-span-3">
              <Textarea rows={8} value={values.devNotes} onChange={(e)=>setField("devNotes",e.target.value)} placeholder="Example: 12-month visit - Gross motor: stands while holding on; Fine motor: pincer grasp present; Language: says dada/baba; Cognitive: searches for hidden objects; Psychosocial: consoles easily. No danger signs noted." />
            </Field>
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
