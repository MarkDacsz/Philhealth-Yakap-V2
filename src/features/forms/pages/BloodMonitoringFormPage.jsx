import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

const days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
const makeRow = () => ({ location: "", afterMedication: "", am: "", pm: "" });

export default function BloodMonitoringFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    ...commonInitialValues,
    monitoringDateFrom: "",
    monitoringDateTo: "",
    rows: days.map(() => makeRow()),
  });

  function updateRow(index, key, value) {
    setField("rows", values.rows.map((r, i) => (i === index ? { ...r, [key]: value } : r)));
  }
  function onSubmit(e) { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Blood Pressure Monitoring Form" description="One-week blood pressure monitoring record. Fill in daily measurements." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="One-Week BP Monitoring" description="Record clinic/home measurements and AM/PM readings.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 max-w-xl">
              <Field label="Date From"><Input type="date" value={values.monitoringDateFrom} onChange={(e) => setField("monitoringDateFrom", e.target.value)} /></Field>
              <Field label="Date To"><Input type="date" value={values.monitoringDateTo} onChange={(e) => setField("monitoringDateTo", e.target.value)} /></Field>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-slate-600">
                    <th className="py-2 pr-3 font-medium">Day</th>
                    <th className="py-2 pr-3 font-medium">Location</th>
                    <th className="py-2 pr-3 font-medium">Taken after Medication</th>
                    <th className="py-2 pr-3 font-medium">AM Measurement</th>
                    <th className="py-2 font-medium">PM Measurement</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((day, i) => (
                    <tr key={day} className="border-b border-slate-100 align-top">
                      <td className="py-2 pr-3 font-medium text-slate-700">{day}</td>
                      <td className="py-2 pr-3">
                        <Select value={values.rows[i].location} onChange={(e) => updateRow(i, "location", e.target.value)}>
                          <option value="">Select</option>
                          <option value="Clinic-based">Clinic-based Measurement</option>
                          <option value="Home-based">Home-based Measurement</option>
                        </Select>
                      </td>
                      <td className="py-2 pr-3">
                        <Select value={values.rows[i].afterMedication} onChange={(e) => updateRow(i, "afterMedication", e.target.value)}>
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </Select>
                      </td>
                      <td className="py-2 pr-3"><Input value={values.rows[i].am} onChange={(e) => updateRow(i, "am", e.target.value)} placeholder="e.g. 120/80" /></td>
                      <td className="py-2"><Input value={values.rows[i].pm} onChange={(e) => updateRow(i, "pm", e.target.value)} placeholder="e.g. 120/80" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
