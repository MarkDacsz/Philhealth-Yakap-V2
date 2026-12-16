import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import FormSection from "../../../components/ui/FormSection";
import { useFormState } from "../hooks/useFormState";

export default function SpecificReferralFormsPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    opt_date:"", opt_client:"", opt_ageSex:"", opt_referringFacility:"", opt_panReferring:"", opt_referralFacility:"", opt_panReferral:"", opt_reason:"", opt_reasonOther:"", opt_vision:"", opt_visionOther:"", opt_txCode:"", opt_patientName:"", opt_for:"", opt_additional:"", opt_signName:"", opt_signDesignation:"", opt_signLicense:"", opt_signAccred:"", opt_feedback1:"", opt_feedback1Date:"", opt_feedback1Remarks:"", opt_feedback2:"", opt_feedback2Date:"", opt_feedback2Remarks:"",
    den_date:"", den_client:"", den_ageSex:"", den_referringFacility:"", den_panReferring:"", den_referralFacility:"", den_panReferral:"", den_reason:"", den_reasonOther:"", den_txCode:"", den_patientName:"", den_for:"", den_additional:"", den_signName:"", den_signDesignation:"", den_signLicense:"", den_signAccred:"",
    can_date:"", can_fromFacility:"", can_fromAccred:"", can_toFacility:"", can_toAccred:"", can_patientName:"", can_age:"", can_birthday:"", can_philhealthId:"", can_diagnosis:"", can_icd10:"", can_indications:"", can_testMammogram:false, can_testBreastUltrasound:false, can_testLdct:false, can_testColonoscopy:false, can_testAfp:false, can_testLiverUltrasound:false, can_physicianName:"", can_physicianDesignation:"", can_physicianLicense:"", can_physicianAccred:"", can_ackName:"", can_ackDate:"", can_screeningFacility:"", can_screeningAccred:"",
  });
  const v = (n) => values[n] ?? "";
  const s = (n) => (e) => setField(n, e.target.type === "checkbox" ? e.target.checked : e.target.value);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Specific Referral Forms" description="Optometry referral, dental referral, and cancer screening test request forms." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FormSection title="Optometry Referral Request Form">
          <Field label="Date of Referral"><Input type="date" value={v("opt_date")} onChange={s("opt_date")} /></Field>
          <Field label="Name of Client"><Input value={v("opt_client")} onChange={s("opt_client")} /></Field>
          <Field label="Age/Sex"><Input value={v("opt_ageSex")} onChange={s("opt_ageSex")} /></Field>
          <Field label="Referring Facility"><Input value={v("opt_referringFacility")} onChange={s("opt_referringFacility")} /></Field>
          <Field label="PAN of Referring Facility"><Input value={v("opt_panReferring")} onChange={s("opt_panReferring")} /></Field>
          <Field label="Referral Facility"><Input value={v("opt_referralFacility")} onChange={s("opt_referralFacility")} /></Field>
          <Field label="PAN of Referral Facility"><Input value={v("opt_panReferral")} onChange={s("opt_panReferral")} /></Field>
          <Field label="Reason for Referral"><Select value={v("opt_reason")} onChange={s("opt_reason")}><option value="">Select</option><option>Optometric Services</option><option>Others</option></Select></Field>
          <Field label="Other reason"><Input value={v("opt_reasonOther")} onChange={s("opt_reasonOther")} /></Field>
          <Field label="Vision Screening Result"><Select value={v("opt_vision")} onChange={s("opt_vision")}><option value="">Select</option><option>Normal</option><option>Abnormal</option><option>Other Findings</option></Select></Field>
          <Field label="Other Findings"><Input value={v("opt_visionOther")} onChange={s("opt_visionOther")} /></Field>
          <Field label="Referral Transaction Code"><Input value={v("opt_txCode")} onChange={s("opt_txCode")} /></Field>
          <Field label="Patient name (referring)" className="md:col-span-2"><Input value={v("opt_patientName")} onChange={s("opt_patientName")} /></Field>
          <Field label="For" className="md:col-span-2"><Textarea rows={2} value={v("opt_for")} onChange={s("opt_for")} /></Field>
          <Field label="Additional Information" className="md:col-span-2"><Textarea rows={2} value={v("opt_additional")} onChange={s("opt_additional")} /></Field>
          <Field label="Printed Name and Signature"><Input value={v("opt_signName")} onChange={s("opt_signName")} /></Field>
          <Field label="Designation"><Input value={v("opt_signDesignation")} onChange={s("opt_signDesignation")} /></Field>
          <Field label="License No."><Input value={v("opt_signLicense")} onChange={s("opt_signLicense")} /></Field>
          <Field label="PhilHealth Accreditation No."><Input value={v("opt_signAccred")} onChange={s("opt_signAccred")} /></Field>
        </FormSection>

        <FormSection title="Dental Referral Request Form">
          <Field label="Date of Referral"><Input type="date" value={v("den_date")} onChange={s("den_date")} /></Field>
          <Field label="Name of Client"><Input value={v("den_client")} onChange={s("den_client")} /></Field>
          <Field label="Age/Sex"><Input value={v("den_ageSex")} onChange={s("den_ageSex")} /></Field>
          <Field label="Referring Facility"><Input value={v("den_referringFacility")} onChange={s("den_referringFacility")} /></Field>
          <Field label="PAN of Referring Facility"><Input value={v("den_panReferring")} onChange={s("den_panReferring")} /></Field>
          <Field label="Referral Facility"><Input value={v("den_referralFacility")} onChange={s("den_referralFacility")} /></Field>
          <Field label="PAN of Referral Facility"><Input value={v("den_panReferral")} onChange={s("den_panReferral")} /></Field>
          <Field label="Reason for Referral"><Select value={v("den_reason")} onChange={s("den_reason")}><option value="">Select</option><option>Oral Health Services</option><option>Others</option></Select></Field>
          <Field label="Other reason"><Input value={v("den_reasonOther")} onChange={s("den_reasonOther")} /></Field>
          <Field label="Referral Transaction Code"><Input value={v("den_txCode")} onChange={s("den_txCode")} /></Field>
          <Field label="Patient name (referring)" className="md:col-span-2"><Input value={v("den_patientName")} onChange={s("den_patientName")} /></Field>
          <Field label="For" className="md:col-span-2"><Textarea rows={2} value={v("den_for")} onChange={s("den_for")} /></Field>
          <Field label="Additional Information" className="md:col-span-2"><Textarea rows={2} value={v("den_additional")} onChange={s("den_additional")} /></Field>
          <Field label="Printed Name and Signature"><Input value={v("den_signName")} onChange={s("den_signName")} /></Field>
          <Field label="Designation"><Input value={v("den_signDesignation")} onChange={s("den_signDesignation")} /></Field>
          <Field label="License No."><Input value={v("den_signLicense")} onChange={s("den_signLicense")} /></Field>
          <Field label="PhilHealth Accreditation Number"><Input value={v("den_signAccred")} onChange={s("den_signAccred")} /></Field>
        </FormSection>

        <FormSection title="Cancer Screening Test Request Form">
          <Field label="Date of Request"><Input type="date" value={v("can_date")} onChange={s("can_date")} /></Field>
          <Field label="Name of Referring Facility"><Input value={v("can_fromFacility")} onChange={s("can_fromFacility")} /></Field>
          <Field label="PhilHealth Accreditation Number (Referring)"><Input value={v("can_fromAccred")} onChange={s("can_fromAccred")} /></Field>
          <Field label="Name of Cancer Screening Facility"><Input value={v("can_screeningFacility")} onChange={s("can_screeningFacility")} /></Field>
          <Field label="PhilHealth Accreditation Number (Screening)"><Input value={v("can_screeningAccred")} onChange={s("can_screeningAccred")} /></Field>
          <Field label="Patient Name (Family, First, Middle Initial)" className="md:col-span-2"><Input value={v("can_patientName")} onChange={s("can_patientName")} /></Field>
          <Field label="Age"><Input value={v("can_age")} onChange={s("can_age")} /></Field>
          <Field label="Birthday"><Input type="date" value={v("can_birthday")} onChange={s("can_birthday")} /></Field>
          <Field label="PhilHealth Identification Number"><Input value={v("can_philhealthId")} onChange={s("can_philhealthId")} /></Field>
          <Field label="Diagnosis/Assessment"><Input value={v("can_diagnosis")} onChange={s("can_diagnosis")} /></Field>
          <Field label="ICD 10"><Input value={v("can_icd10")} onChange={s("can_icd10")} /></Field>
          <Field label="Indications" className="md:col-span-2"><Textarea rows={2} value={v("can_indications")} onChange={s("can_indications")} /></Field>
          <div className="md:col-span-2 xl:col-span-3">
            <p className="mb-2 text-sm font-medium text-slate-700">Screening Test Requested</p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {[["can_testMammogram","Mammogram"],["can_testBreastUltrasound","Breast Ultrasound"],["can_testLdct","Low Dose Chest CT Scan"],["can_testColonoscopy","Colonoscopy"],["can_testAfp","Alpha Fetoprotein"],["can_testLiverUltrasound","Liver Ultrasound"]].map(([name,label]) => (
                <label key={name} className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[name]} onChange={(e)=>setField(name,e.target.checked)} />{label}</label>
              ))}
            </div>
          </div>
          <Field label="Name and Signature of Requesting Physician"><Input value={v("can_physicianName")} onChange={s("can_physicianName")} /></Field>
          <Field label="Designation"><Input value={v("can_physicianDesignation")} onChange={s("can_physicianDesignation")} /></Field>
          <Field label="PRC License Number"><Input value={v("can_physicianLicense")} onChange={s("can_physicianLicense")} /></Field>
          <Field label="PhilHealth Accreditation Number"><Input value={v("can_physicianAccred")} onChange={s("can_physicianAccred")} /></Field>
          <Field label="Patient Acknowledgement (Name and Signature)"><Input value={v("can_ackName")} onChange={s("can_ackName")} /></Field>
          <Field label="Date Signed"><Input type="date" value={v("can_ackDate")} onChange={s("can_ackDate")} /></Field>
        </FormSection>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={reset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
