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

export default function AvailmentSlipFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    yasTransactionNo: "", encounterDateTime: "", dateGenerated: "", transactionStatus: "", yakapClinic: "", panHciId: "",
    patientName: "", philhealthPin: "", contactNo: "", dobAge: "", sex: "", encounterId: "",
    consultationType: "", attendingProvider: "", chiefComplaint: "", diagnosisAssessment: "", providerLicenseAccreditation: "", gamotPrescriptionIssued: "",
    screeningRows: [
      { service: "", category: "", dateOrdered: "", datePerformed: "", status: "", reference: "" },
      { service: "", category: "", dateOrdered: "", datePerformed: "", status: "", reference: "" },
      { service: "", category: "", dateOrdered: "", datePerformed: "", status: "", reference: "" },
    ],
    gamotRows: [
      { medicine: "", strength: "", directions: "", quantity: "", prescriptionDate: "", reference: "" },
      { medicine: "", strength: "", directions: "", quantity: "", prescriptionDate: "", reference: "" },
    ],
    referralRows: [
      { destination: "", reason: "", dateReferred: "", status: "", reference: "" },
      { destination: "", reason: "", dateReferred: "", status: "", reference: "" },
    ],
    providerNameDesignation: "", providerSignature: "", attestationDate: "", systemStatus: "", validationReference: "",
  });
  const v = (n) => values[n] ?? "";
  const s = (n) => (e) => setField(n, e.target.value);
  const setRow = (key, idx, field, val) => setField(key, values[key].map((r,i)=> i===idx ? {...r,[field]:val} : r));
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="YAKAP Availment Slip" description="Transaction-level source record for consultation, screening/diagnostic services, GAMOT prescription, referral/follow-up, and provider attestation." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FormSection title="Transaction details">
          <Field label="YAS / Transaction No."><Input value={v("yasTransactionNo")} onChange={s("yasTransactionNo")} /></Field>
          <Field label="Date & time of encounter"><Input type="datetime-local" value={v("encounterDateTime")} onChange={s("encounterDateTime")} /></Field>
          <Field label="Date generated"><Input type="date" value={v("dateGenerated")} onChange={s("dateGenerated")} /></Field>
          <Field label="Transaction status"><Input value={v("transactionStatus")} onChange={s("transactionStatus")} /></Field>
          <Field label="YAKAP Clinic / HCI"><Input value={v("yakapClinic")} onChange={s("yakapClinic")} /></Field>
          <Field label="PAN / HCI ID"><Input value={v("panHciId")} onChange={s("panHciId")} /></Field>
          <Field label="Patient name"><Input value={v("patientName")} onChange={s("patientName")} /></Field>
          <Field label="PhilHealth PIN"><Input value={v("philhealthPin")} onChange={s("philhealthPin")} /></Field>
          <Field label="Contact no."><Input value={v("contactNo")} onChange={s("contactNo")} /></Field>
          <Field label="Date of birth / Age"><Input value={v("dobAge")} onChange={s("dobAge")} /></Field>
          <Field label="Sex"><Select value={v("sex")} onChange={s("sex")}><option value="">Select</option><option>Female</option><option>Male</option><option>Other / not stated</option></Select></Field>
          <Field label="Encounter ID (if separate)"><Input value={v("encounterId")} onChange={s("encounterId")} /></Field>
        </FormSection>

        <FormSection title="I. Consultation / Initial Assessment">
          <Field label="Consultation type"><Select value={v("consultationType")} onChange={s("consultationType")}><option value="">Select</option><option>Initial</option><option>Follow-up</option></Select></Field>
          <Field label="Attending physician / provider"><Input value={v("attendingProvider")} onChange={s("attendingProvider")} /></Field>
          <Field label="Provider license / accreditation no."><Input value={v("providerLicenseAccreditation")} onChange={s("providerLicenseAccreditation")} /></Field>
          <Field label="GAMOT prescription issued"><Select value={v("gamotPrescriptionIssued")} onChange={s("gamotPrescriptionIssued")}><option value="">Select</option><option>Yes</option><option>No</option><option>Not applicable</option></Select></Field>
          <Field label="Chief complaint / reason for visit" className="md:col-span-2"><Textarea rows={2} value={v("chiefComplaint")} onChange={s("chiefComplaint")} /></Field>
          <Field label="Diagnosis / assessment (if established)" className="md:col-span-2"><Textarea rows={2} value={v("diagnosisAssessment")} onChange={s("diagnosisAssessment")} /></Field>
        </FormSection>

        <FormSection title="II. Screening and Diagnostic Services" description="Record each service separately.">
          <div className="md:col-span-2 xl:col-span-3 space-y-3 overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead><tr className="border-b border-slate-200 text-left text-slate-600"><th className="py-2 pr-2 font-medium">Service/Test</th><th className="py-2 pr-2 font-medium">Category</th><th className="py-2 pr-2 font-medium">Date ordered</th><th className="py-2 pr-2 font-medium">Date performed</th><th className="py-2 pr-2 font-medium">Status</th><th className="py-2 font-medium">Reference</th></tr></thead>
              <tbody>
                {values.screeningRows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 pr-2"><Input value={row.service} onChange={(e)=>setRow("screeningRows",i,"service",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Select value={row.category} onChange={(e)=>setRow("screeningRows",i,"category",e.target.value)}><option value="">Select</option><option>Screening</option><option>Diagnostic</option><option>Monitoring</option></Select></td>
                    <td className="py-2 pr-2"><Input type="date" value={row.dateOrdered} onChange={(e)=>setRow("screeningRows",i,"dateOrdered",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input type="date" value={row.datePerformed} onChange={(e)=>setRow("screeningRows",i,"datePerformed",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Select value={row.status} onChange={(e)=>setRow("screeningRows",i,"status",e.target.value)}><option value="">Select</option><option>Ordered</option><option>Performed</option><option>Result pending</option><option>Not performed</option></Select></td>
                    <td className="py-2"><Input value={row.reference} onChange={(e)=>setRow("screeningRows",i,"reference",e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FormSection>

        <FormSection title="III. Treatment Plan / GAMOT Prescription" description="Medicines prescribed under the consultation.">
          <div className="md:col-span-2 xl:col-span-3 overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead><tr className="border-b border-slate-200 text-left text-slate-600"><th className="py-2 pr-2 font-medium">Medicine (generic)</th><th className="py-2 pr-2 font-medium">Strength/Form</th><th className="py-2 pr-2 font-medium">Directions</th><th className="py-2 pr-2 font-medium">Qty</th><th className="py-2 pr-2 font-medium">Date</th><th className="py-2 font-medium">Reference</th></tr></thead>
              <tbody>
                {values.gamotRows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 pr-2"><Input value={row.medicine} onChange={(e)=>setRow("gamotRows",i,"medicine",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input value={row.strength} onChange={(e)=>setRow("gamotRows",i,"strength",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input value={row.directions} onChange={(e)=>setRow("gamotRows",i,"directions",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input value={row.quantity} onChange={(e)=>setRow("gamotRows",i,"quantity",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input type="date" value={row.prescriptionDate} onChange={(e)=>setRow("gamotRows",i,"prescriptionDate",e.target.value)} /></td>
                    <td className="py-2"><Input value={row.reference} onChange={(e)=>setRow("gamotRows",i,"reference",e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FormSection>

        <FormSection title="IV. Referral / Follow-up / Additional Services">
          <div className="md:col-span-2 xl:col-span-3 overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead><tr className="border-b border-slate-200 text-left text-slate-600"><th className="py-2 pr-2 font-medium">Destination / Service</th><th className="py-2 pr-2 font-medium">Reason</th><th className="py-2 pr-2 font-medium">Date referred</th><th className="py-2 pr-2 font-medium">Status</th><th className="py-2 font-medium">Reference</th></tr></thead>
              <tbody>
                {values.referralRows.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100">
                    <td className="py-2 pr-2"><Input value={row.destination} onChange={(e)=>setRow("referralRows",i,"destination",e.target.value)} placeholder="Optometry/Dental/Specialist/Cancer screening/Other" /></td>
                    <td className="py-2 pr-2"><Input value={row.reason} onChange={(e)=>setRow("referralRows",i,"reason",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Input type="date" value={row.dateReferred} onChange={(e)=>setRow("referralRows",i,"dateReferred",e.target.value)} /></td>
                    <td className="py-2 pr-2"><Select value={row.status} onChange={(e)=>setRow("referralRows",i,"status",e.target.value)}><option value="">Select</option><option>Requested</option><option>Scheduled</option><option>Completed</option><option>Not completed</option></Select></td>
                    <td className="py-2"><Input value={row.reference} onChange={(e)=>setRow("referralRows",i,"reference",e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FormSection>

        <FormSection title="V. Provider Attestation and System Validation">
          <Field label="Name / designation"><Input value={v("providerNameDesignation")} onChange={s("providerNameDesignation")} /></Field>
          <Field label="Signature / electronic authentication"><Input value={v("providerSignature")} onChange={s("providerSignature")} /></Field>
          <Field label="Date"><Input type="date" value={v("attestationDate")} onChange={s("attestationDate")} /></Field>
          <Field label="Electronic system status"><Select value={v("systemStatus")} onChange={s("systemStatus")}><option value="">Select</option><option>Submitted</option><option>Validated</option><option>Return to Facility (RTF)</option><option>Rejected</option></Select></Field>
          <Field label="Validation / RTF reference" className="md:col-span-2"><Input value={v("validationReference")} onChange={s("validationReference")} /></Field>
          <div className="md:col-span-2 xl:col-span-3 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
            <p><span className="font-medium">Data privacy:</span> Patient and medical information shall be handled in accordance with applicable data privacy and confidentiality requirements and used only for authorized healthcare, PhilHealth processing, monitoring, audit, and reporting purposes.</p>
            <p className="mt-2"><span className="font-medium">Purpose note:</span> The YAS captures transaction-level source data for performance monitoring and payment validation. A prescription, order, or referral alone does not establish completion of the corresponding service.</p>
          </div>
        </FormSection>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={reset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
