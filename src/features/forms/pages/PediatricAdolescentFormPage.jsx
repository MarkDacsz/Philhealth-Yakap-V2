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
const vaccines = ["BCG","Hepatitis B Vaccine","Pentavalent vaccine (DPT-HiB-Hep B)","Inactivated Polio Vaccine","Oral Polio Vaccine","Measles Mumps Rubella Vaccine (MMR)","Pneumococcal Conjugate Vaccine (PCV)","Rotavirus","Inactivated Influenza Vaccine","Hepatitis A Vaccine","Varicella","Typhoid","Japanese Encephalitis","Meningococcal","Measles-Rubella and Tetanus diphtheria (Mr-Td) or Measles only","Human Papillomavirus (HPV)","Inactivated Influenza Vaccine (adolescent)","COVID-19 vaccine"];

function VaxRow({ label, name, values, setField }) {
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-slate-100 py-2 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center">
      <span className="text-sm text-slate-700">{label}</span>
      <Select value={values[name] || ""} onChange={(e)=>setField(name,e.target.value)}><option value="">Select status</option>{vaxOptions.map(o=><option key={o} value={o}>{o}</option>)}</Select>
    </div>
  );
}

const rapidQuestions = [
  "Ikaw ba ay nakakaranas ng pananakit o pananakot sa inyong tahanan/bahay?",
  "May mga pagkakataon ba na pinag-iisipan mong maglayas o umalis na ng inyong bahay?",
  "Nakaranas ka ba ng bullying na pisikal o cyber bullying sa paaralan o sa trabaho?",
  "May pagkakataon ba na seryoso mong naisip na wakasan ang iyong buhay?",
  "Naninigarilyo ka ba?",
  "Umiinom ka ba ng alak?",
  "Nakakita ka na ba ng mga ipinagbabawal na \"gamot\" o drugs?",
  "Ikaw ba ay nakaranas ng magkarelasyon (boyfriend/girlfriend)?",
  "Ikaw ba ay nakaranas ng makipag sex o makipagtalik?",
  "Nakaranas ka ba na ikaw ay pinilit makipag sex?",
  "Ikaw ba ay nakaranas nang mabuntis o makabuntis?",
  "Gusto mo bang magpa-counsel o komunsulta para matulungan ka?",
];

export default function PediatricAdolescentFormPage() {
  const initial = { ...commonInitialValues, routineOverall:"", specialOther:"", specialOtherStatus:"", smrAssessed:"", smrPubicHair:"", smrBreasts:"", smrGenital:"", smrAssessment:"", statusStudent:false,statusWorking:false,statusNotStudyWork:false,statusNoPartner:false,statusLiveIn:false,statusMarried:false,statusWithParents:false,statusOtherHousehold:"",statusLivingAlone:false };
  vaccines.forEach((_,i)=> initial[`vax_${i}`]="");
  rapidQuestions.forEach((_,i)=> initial[`rapid_${i}`]="");
  const { values, setField, reset, submitted, setSubmitted } = useFormState(initial);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const check = (name,label) => <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[name]} onChange={(e)=>setField(name,e.target.checked)} />{label}</label>;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Assessment Form for Adolescent Patients (Pediatrics)" description="Immunization history, Tanner staging/sexual maturity rating, and Rapid HEADSSS assessment for adolescents (10-19 y/o)." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Immunization history" description="Select at least one that applies.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <Field label="Routine Childhood Immunization (overall status)" className="max-w-xl">
              <Select value={values.routineOverall} onChange={(e)=>setField("routineOverall",e.target.value)}><option value="">Select</option><option>Complete for Age</option><option>Incomplete vaccination</option><option>Needs catch-up for vaccination</option><option>Unrecalled vaccination</option></Select>
            </Field>
            {vaccines.map((label,i)=><VaxRow key={label} label={label} name={`vax_${i}`} values={values} setField={setField} />)}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Field label="Others (not mentioned above, please specify)"><Input value={values.specialOther} onChange={(e)=>setField("specialOther",e.target.value)} /></Field>
              <Field label="Status"><Select value={values.specialOtherStatus} onChange={(e)=>setField("specialOtherStatus",e.target.value)}><option value="">Select status</option>{vaxOptions.map(o=><option key={o}>{o}</option>)}</Select></Field>
            </div>
          </div>
        </FormSection>

        <FormSection title="Tanner Staging / Sexual Maturity Ratings (SMR)" description="For Sexual Maturity Rating (SMR) or Tanner staging, ask for assent/consent and assure confidentiality.">
          <Field label="SMR assessment"><Select value={values.smrAssessed} onChange={(e)=>setField("smrAssessed",e.target.value)}><option value="">Select</option><option>Assessed (with consent/assent)</option><option>Not Assessed</option></Select></Field>
          <Field label="Pubic Hair Stage"><Input value={values.smrPubicHair} onChange={(e)=>setField("smrPubicHair",e.target.value)} placeholder="Stage 1-5" /></Field>
          <Field label="Breasts (female) Stage"><Input value={values.smrBreasts} onChange={(e)=>setField("smrBreasts",e.target.value)} placeholder="Stage 1-5" /></Field>
          <Field label="Genital (male) Stage"><Input value={values.smrGenital} onChange={(e)=>setField("smrGenital",e.target.value)} placeholder="Stage 1-5" /></Field>
          <Field label="Assessment"><Select value={values.smrAssessment} onChange={(e)=>setField("smrAssessment",e.target.value)}><option value="">Select</option><option>At par with age</option><option>Delayed puberty (&gt;12 years old)</option><option>Early puberty</option></Select></Field>
          <div className="md:col-span-2 xl:col-span-3 text-xs text-slate-500 space-y-1">
            <p><span className="font-medium">Pubic Hair:</span> Stage 1 No hair; Stage 2 Downy hair; Stage 3 Scant terminal hair; Stage 4 Terminal hair fills pubic region; Stage 5 Extends beyond inguinal crease onto thigh.</p>
            <p><span className="font-medium">Female Breast:</span> Stage 1 No glandular tissue; Stage 2 Breast bud; Stage 3 Tissue outside areola; Stage 4 Areola elevated; Stage 5 Areolar mound recedes.</p>
            <p><span className="font-medium">Male Genitalia:</span> Stage 1 &lt;4 ml; Stage 2 4-8 ml; Stage 3 9-12 ml; Stage 4 15-20 ml; Stage 5 &gt;20 ml.</p>
          </div>
        </FormSection>

        <FormSection title="Rapid HEADSSS Assessment Tool (Filipino Version)" description="For adolescent patients ages 10-19 y/o. Ask for assent and consent. Answers are confidential.">
          <div className="md:col-span-2 xl:col-span-3 space-y-3">
            <p className="text-sm font-medium text-slate-800">Katayuan (pumili ng angkop)</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {check("statusStudent","Estudyante / nag-aaral")}
              {check("statusWorking","Nagtratrabaho")}
              {check("statusNotStudyWork","Hindi nag-aaral o hindi nagtratrabaho")}
              {check("statusNoPartner","Walang asawa, walang karelasyon")}
              {check("statusLiveIn","May kinakasama / live-in")}
              {check("statusMarried","May asawa o kasal")}
              {check("statusWithParents","Naninirahan kasama ang mga magulang")}
              {check("statusLivingAlone","Naninirahan mag-isa")}
            </div>
            <Field label="Iba pang kasamahan sa bahay bukod sa magulang" className="max-w-md"><Input value={values.statusOtherHousehold} onChange={(e)=>setField("statusOtherHousehold",e.target.value)} /></Field>
            <div className="mt-4 space-y-3">
              {rapidQuestions.map((q,i)=>(
                <div key={i} className="grid gap-2 border-b border-slate-100 pb-3 sm:grid-cols-[minmax(0,1fr)_180px] sm:items-center">
                  <p className="text-sm text-slate-700">{i+1}. {q}</p>
                  <Select value={values[`rapid_${i}`]} onChange={(e)=>setField(`rapid_${i}`,e.target.value)}><option value="">Select</option><option>Hindi</option><option>Oo</option></Select>
                </div>
              ))}
            </div>
            <p className="text-xs text-amber-700 bg-amber-50 rounded-md px-3 py-2">Prompt: Proceed to Full HEADSSS questionnaire if “Oo/Yes” to any of these questions.</p>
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
