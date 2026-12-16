import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import Checkbox from "../../../components/ui/Checkbox";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

export default function ObGynFormPage() {
  const { values, setField, reset, submitted, setSubmitted } = useFormState({
    ...commonInitialValues,
    menarche: "", menarcheAgeYear: "", lmp: "", lmpDate: "", menopause: "", menopauseAge: "",
    contraceptiveStatus: "", contraceptiveWantsStart: "", contraceptiveCurrent: "",
    gynecologicalDiseases: "", gynecologicalDiseasesSpecify: "", std: "", stdSpecify: "",
    everPregnant: "", currentlyPregnant: "", prenatalVisits: "",
    gravida: "", para: "", term: "", preterm: "", abortion: "", living: "",
    aog: "", edd: "",
    fh: "", fht: "", efw: "", l1: "", l2: "", l3: "", l4: "",
    perinealInspection: "", speculumExam: "", internalExam: "", bimanualExam: "", rectovaginalExam: "",
  });
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const v = (n) => values[n] ?? "";
  const s = (n) => (e) => setField(n, e.target.type === "checkbox" ? e.target.checked : e.target.value);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Assessment Form for Obstetrics and Gynecology Patients" description="For female patients only. Fill out applicable gynecological and obstetrics information." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="Gynecological history" description="Ask for assent/consent and ensure privacy when appropriate.">
          <Field label="Menarche (First Menstrual Period)">
            <Select value={v("menarche")} onChange={s("menarche")}><option value="">Select</option><option>No</option><option>Yes</option></Select>
          </Field>
          <Field label="Menarche year/age (if yes)"><Input value={v("menarcheAgeYear")} onChange={s("menarcheAgeYear")} /></Field>
          <Field label="Last Menstrual Period (LMP)">
            <Select value={v("lmp")} onChange={s("lmp")}><option value="">Select</option><option>Not Applicable</option><option>Yes</option></Select>
          </Field>
          <Field label="LMP Date"><Input type="date" value={v("lmpDate")} onChange={s("lmpDate")} /></Field>
          <Field label="Menopause">
            <Select value={v("menopause")} onChange={s("menopause")}><option value="">Select</option><option>No</option><option>Yes</option></Select>
          </Field>
          <Field label="Menopause age (if yes)"><Input value={v("menopauseAge")} onChange={s("menopauseAge")} /></Field>
          <Field label="Contraceptive Use">
            <Select value={v("contraceptiveStatus")} onChange={s("contraceptiveStatus")}>
              <option value="">Select</option>
              <option>Not applicable</option>
              <option>Without contraceptive use</option>
              <option>Without contraceptive use and wants to start</option>
              <option>With contraceptive use</option>
            </Select>
          </Field>
          <Field label="Contraceptive (wants to start / current)"><Input value={v("contraceptiveWantsStart")} onChange={s("contraceptiveWantsStart")} placeholder="Type contraceptive method" /></Field>
          <Field label="Gynecological Diseases (if any)">
            <Select value={v("gynecologicalDiseases")} onChange={s("gynecologicalDiseases")}><option value="">Select</option><option>None</option><option>Yes</option></Select>
          </Field>
          <Field label="Gynecological disease (specify)"><Input value={v("gynecologicalDiseasesSpecify")} onChange={s("gynecologicalDiseasesSpecify")} /></Field>
          <Field label="Sexually Transmitted Diseases (if any)">
            <Select value={v("std")} onChange={s("std")}><option value="">Select</option><option>None</option><option>Yes</option></Select>
          </Field>
          <Field label="STD (specify)"><Input value={v("stdSpecify")} onChange={s("stdSpecify")} /></Field>
        </FormSection>

        <FormSection title="Obstetrics history">
          <Field label="Has the patient ever been pregnant?"><Select value={v("everPregnant")} onChange={s("everPregnant")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Currently pregnant?"><Select value={v("currentlyPregnant")} onChange={s("currentlyPregnant")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="No. Prenatal Check-ups (if currently pregnant)"><Select value={v("prenatalVisits")} onChange={s("prenatalVisits")}><option value="">Select</option><option>&lt; 8 visits</option><option>&gt; 8 visits</option></Select></Field>
          <Field label="Gravida (G)"><Input value={v("gravida")} onChange={s("gravida")} /></Field>
          <Field label="Para (P)"><Input value={v("para")} onChange={s("para")} /></Field>
          <Field label="Term (T)"><Input value={v("term")} onChange={s("term")} /></Field>
          <Field label="Preterm (P)"><Input value={v("preterm")} onChange={s("preterm")} /></Field>
          <Field label="Abortion (A)"><Input value={v("abortion")} onChange={s("abortion")} /></Field>
          <Field label="Living (L)"><Input value={v("living")} onChange={s("living")} /></Field>
          <Field label="Age of Gestation (AOG)"><Input value={v("aog")} onChange={s("aog")} placeholder="Auto-computed based on LMP in source form" /></Field>
          <Field label="Expected Date of Delivery (EDD)"><Input value={v("edd")} onChange={s("edd")} placeholder="Auto-computed based on LMP in source form" /></Field>
        </FormSection>

        <FormSection title="Physical examination / other examinations">
          <Field label="Fundal Height (FH)"><Input value={v("fh")} onChange={s("fh")} /></Field>
          <Field label="Fetal Heart Tone (FHT)"><Input value={v("fht")} onChange={s("fht")} /></Field>
          <Field label="Estimated Fetal Weight (EFW)"><Input value={v("efw")} onChange={s("efw")} /></Field>
          <Field label="Leopold's Maneuver L1"><Input value={v("l1")} onChange={s("l1")} /></Field>
          <Field label="Leopold's Maneuver L2"><Input value={v("l2")} onChange={s("l2")} /></Field>
          <Field label="Leopold's Maneuver L3"><Input value={v("l3")} onChange={s("l3")} /></Field>
          <Field label="Leopold's Maneuver L4"><Input value={v("l4")} onChange={s("l4")} /></Field>
          <Field label="Perineal Inspection"><Input value={v("perinealInspection")} onChange={s("perinealInspection")} /></Field>
          <Field label="Speculum Examination"><Input value={v("speculumExam")} onChange={s("speculumExam")} /></Field>
          <Field label="Internal Examination"><Input value={v("internalExam")} onChange={s("internalExam")} /></Field>
          <Field label="Bimanual Examination"><Input value={v("bimanualExam")} onChange={s("bimanualExam")} /></Field>
          <Field label="Rectovaginal Examination"><Input value={v("rectovaginalExam")} onChange={s("rectovaginalExam")} /></Field>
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
