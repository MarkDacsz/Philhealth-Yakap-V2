import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";
import Checkbox from "../../../components/ui/Checkbox";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

export default function ReferralRequestFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    ...commonInitialValues,
    medicalHistory: "",
    physicalAssessment: "",
    diagnosisImpression: "",
    referToSpecialist: false,
    specialistName: "",
    otherSpecialist: "",
    referralReason: "",
    referCancerScreening: false,
    referOptometry: false,
    referDental: false,
    referEmergencyCare: false,
    referTBDots: false,
    referAnimalBite: false,
    referSevereAcuteMalnutrition: false,
    referMentalHealthFacility: false,
    referPhysicalTherapy: false,
    referDATRC: false,
    referMhGAP: false,
    referDevelopmentalPediatrician: false,
    referSPED: false,
    referVAWC: false,
    referOthers: "",
  });

  function onSubmit(e) { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
  const check = (name, label) => (
    <Checkbox label={label} checked={!!values[name]} onChange={(e) => setField(name, e.target.checked)} />
  );

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Referral Request Form" description="Record referral details for the patient. Fill in required clinical information and select referral destinations." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Clinical information" description="Write all necessary information.">
          <Field label="A. Medical History" required className="md:col-span-2 xl:col-span-3">
            <Textarea rows="4" value={values.medicalHistory} onChange={(e) => setField("medicalHistory", e.target.value)} />
          </Field>
          <Field label="B. Physical Assessment including Vital Signs" required className="md:col-span-2 xl:col-span-3">
            <Textarea rows="4" value={values.physicalAssessment} onChange={(e) => setField("physicalAssessment", e.target.value)} />
          </Field>
          <Field label="C. Diagnosis / Impression" required className="md:col-span-2 xl:col-span-3">
            <Textarea rows="4" value={values.diagnosisImpression} onChange={(e) => setField("diagnosisImpression", e.target.value)} />
          </Field>
        </FormSection>

        <FormSection title="D. Referral (select at least one)" description="Select the appropriate referral destination(s).">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <div className="space-y-3">
              <label className="flex items-start gap-2 text-sm text-slate-700">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values.referToSpecialist} onChange={(e)=>setField("referToSpecialist", e.target.checked)} />
                <span className="font-medium">Refer to specialist</span>
              </label>
              {values.referToSpecialist && (
                <div className="ml-6 max-w-md">
                  <Field label="Specialist (search/select name)">
                    <Input value={values.specialistName} onChange={(e) => setField("specialistName", e.target.value)} placeholder="Enter specialist" />
                  </Field>
                </div>
              )}
              <div className="ml-6 max-w-md">
                <Field label="Other Specialist, Please Specify">
                  <Input value={values.otherSpecialist} onChange={(e) => setField("otherSpecialist", e.target.value)} />
                </Field>
              </div>
              <div className="ml-6 max-w-xl">
                <Field label="Reason for referral">
                  <Input value={values.referralReason} onChange={(e) => setField("referralReason", e.target.value)} />
                </Field>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="mb-2 text-sm font-medium text-slate-800">Refer to (other primary care services)</p>
              <div className="space-y-2 ml-1">
                {check("referCancerScreening", "Cancer Screening (see the referral form for Cancer Screening)")}
                {check("referOptometry", "Optometry Services (see the referral form for Optometry Services)")}
                {check("referDental", "Dental Services (see the referral form for Dental)")}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="mb-2 text-sm font-medium text-slate-800">Refer to</p>
              <div className="grid gap-2 sm:grid-cols-2 ml-1">
                {check("referEmergencyCare", "Emergency Care/Services")}
                {check("referTBDots", "TB DOTS Center")}
                {check("referAnimalBite", "Animal Bite Center")}
                {check("referSevereAcuteMalnutrition", "Severe Acute Malnutrition Treatment Facility")}
                {check("referMentalHealthFacility", "Mental Health Facility")}
                {check("referPhysicalTherapy", "Physical Therapy and Rehabilitation Centers")}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-2 ml-1">
              {check("referDATRC", "Refer to Drug Abuse Treatment and Rehabilitation Center (DATRC) for further screening and management for any history of or current substance use")}
              {check("referMhGAP", "Refer to Mental Health Gap Action Programme (mhGAP)-trained personnel for Mental Health concerns or Traumatic Life Events")}
              {check("referDevelopmentalPediatrician", "Refer to Developmental Pediatrician (for Pediatric patients) for proper assessment and management in case with Neurodevelopmental red flags")}
              {check("referSPED", "Refer to SPED or Special Needs Education (for Pediatric School-Age patients) for presence of any neurodevelopmental delay")}
              {check("referVAWC", "Refer to VAWC desk for any signs of Physical abuse with trauma or injuries")}
            </div>

            <div className="max-w-xl">
              <Field label="Others">
                <Input value={values.referOthers} onChange={(e) => setField("referOthers", e.target.value)} placeholder="Specify other referral" />
              </Field>
            </div>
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
