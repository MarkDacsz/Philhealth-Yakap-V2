import { Plus, Trash2, RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

const emptyRow = () => ({ medicine: "", route: "", quantityPerIntake: "", frequency: "", duration: "", quantity: "", date: "" });

export default function PrescriptionFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    ...commonInitialValues,
    instructions: "",
    medications: [emptyRow()],
  });

  function updateMed(index, key, value) {
    const next = values.medications.map((row, i) => (i === index ? { ...row, [key]: value } : row));
    setField("medications", next);
  }
  function addRow() { setField("medications", [...values.medications, emptyRow()]); }
  function removeRow(index) {
    setField("medications", values.medications.length === 1 ? [emptyRow()] : values.medications.filter((_, i) => i !== index));
  }
  function onSubmit(e) { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Medication Prescription Form" description="Fill out prescription details. Fields marked with * are mandatory where applicable." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Medication prescription" description="Add one or more prescribed medicines.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <Field label="Instructions" className="max-w-3xl">
              <Input value={values.instructions} onChange={(e) => setField("instructions", e.target.value)} placeholder="General instructions" />
            </Field>
            {values.medications.map((row, index) => (
              <div key={index} className="rounded-lg border border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-800">Medicine {index + 1}</p>
                  <button type="button" onClick={() => removeRow(index)} className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"><Trash2 size={14} />Remove</button>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <Field label="Medicine / Strength / Form / Volume" required className="md:col-span-2">
                    <Input value={row.medicine} onChange={(e) => updateMed(index, "medicine", e.target.value)} placeholder="e.g. Amoxicillin 500mg capsule" />
                  </Field>
                  <Field label="Route" required>
                    <Input value={row.route} onChange={(e) => updateMed(index, "route", e.target.value)} placeholder="Oral, sublingual, etc." />
                  </Field>
                  <Field label="Quantity per Intake" required>
                    <Input value={row.quantityPerIntake} onChange={(e) => updateMed(index, "quantityPerIntake", e.target.value)} />
                  </Field>
                  <Field label="Frequency" required>
                    <Input value={row.frequency} onChange={(e) => updateMed(index, "frequency", e.target.value)} placeholder="e.g. 3 times a day" />
                  </Field>
                  <Field label="Duration" required>
                    <Input value={row.duration} onChange={(e) => updateMed(index, "duration", e.target.value)} placeholder="e.g. 7 days" />
                  </Field>
                  <Field label="Quantity" required>
                    <Input value={row.quantity} onChange={(e) => updateMed(index, "quantity", e.target.value)} placeholder="Total quantity" />
                  </Field>
                  <Field label="Date" required>
                    <Input type="date" value={row.date} onChange={(e) => updateMed(index, "date", e.target.value)} />
                  </Field>
                </div>
              </div>
            ))}
            <Button type="button" variant="secondary" onClick={addRow}><Plus size={16} />Add medicine</Button>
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
