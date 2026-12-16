import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

const pmh = ["None","Diabetes Mellitus","Hypertension","Heart disease","Stroke","Vision Problems","Hearing Problems","Thyroid disorders","Skin Diseases","Bleeding Disorders","Autoimmune Disorders","Congenital Disorders","Bronchial asthma","COPD/emphysema/ bronchitis","Tuberculosis","Liver Diseases","Kidney disorders","Cancer","Sexually Transmitted Infections","Mental, Neurological, and Substance abuse condition","Previous Hospitalization/s","Previous Surgery/s","Previous Accident/s or Injury/s","Others"];
const fmh = ["None","Diabetes Mellitus","Hypertension","Heart disease","Stroke","Vision Problems","Hearing Problems","Thyroid disorders","Skin Diseases","Bleeding Disorders","Autoimmune Disorders","Congenital Disorders","Bronchial asthma","COPD/emphysema/ bronchitis","Tuberculosis","Liver Diseases","Kidney disorders","Sexually Transmitted Infections","Mental, Neurological, and Substance abuse condition","Cancer","Allergies (Food and/or Medication)"];

function Checks({ items, prefix, values, setField, cols="sm:grid-cols-2 lg:grid-cols-3" }) {
  return <div className={`grid gap-2 ${cols}`}>{items.map((item)=>{ const key=`${prefix}_${item}`; return <label key={key} className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[key]} onChange={(e)=>setField(key,e.target.checked)} /><span>{item}</span></label>; })}</div>;
}

export default function FpeFormPage() {
  const init = { ...commonInitialValues, fpeClassification:"", transferFrom:"", allergiesFood:"", allergiesFoodSpecify:"", allergiesMedication:"", allergiesMedicationSpecify:"", allergiesOthers:"", currentMeds:"", otherMeds:"", immunizationHistory:"", smokingHistory:"", alcoholConsumption:"", alcoholTypes:"", alcoholYears:"", alcoholGlassesPerDay:"", alcoholFrequency:"", substanceAbuse:"", dietNutrition:"", physicalActivity:"", fluorideToothpaste:"", dentalCheckup:"", dentalCheckupYear:"", neighborhoodDiseases:"", neighborhoodDiseasesSpecify:"", mentalHealth:"", mentalHealthSpecify:"",
    menarche:"", menarcheAge:"", menopause:"", menopauseAge:"", lmp:"", lmpDate:"", contraceptiveUse:"", contraceptiveDetail:"", gynDiseases:"", gynDiseasesSpecify:"", std:"", stdSpecify:"", everPregnant:"", currentlyPregnant:"", prenatalVisits:"", obG:"",obP:"",obT:"",obPt:"",obA:"",obL:"", aog:"", edd:"",
    generalSurvey:"", bpSystolic:"", bpDiastolic:"", heartRate:"", respiratoryRate:"", temperature:"", weightKg:"", heightCm:"", bmi:"", waistCm:"", muacCm:"", pWeight:"", pLengthHeight:"", pBmi:"", pHeadCirc:"", pMuac:"", pSkinfold:"", pWaist:"", pHip:"",
    facilitatorName:"", facilitatorRole:"" };
  pmh.forEach(i=>init[`pmh_${i}`]=false); fmh.forEach(i=>init[`fmh_${i}`]=false);
  const { values, setField, reset, submitted, setSubmitted } = useFormState(init);
  const v = (n)=>values[n] ?? ""; const s=(n)=>(e)=>setField(n,e.target.value);
  const onSubmit=(e)=>{e.preventDefault(); setSubmitted(true); window.scrollTo({top:0,behavior:"smooth"});};

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="Health Screening / FPE Form" description="First Patient Encounter (FPE) health screening form. Fill all necessary information." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FormSection title="FPE Classification">
          <Field label="First Patient Encounter (FPE) Classification" required>
            <Select value={v("fpeClassification")} onChange={s("fpeClassification")}><option value="">Select</option><option>New FPE - First Primary Care Provider Registration</option><option>New FPE - Transfer from previous Primary Care Provider</option><option>Repeat FPE (Updating health profile if without consultation for some years)</option></Select>
          </Field>
          {v("fpeClassification").includes("Transfer") && <Field label="Transfer from facility"><Input value={v("transferFrom")} onChange={s("transferFrom")} /></Field>}
        </FormSection>

        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="2. Patient's Past Medical History (Medical and Surgical)" description="Check all that apply.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <Checks items={pmh} prefix="pmh" values={values} setField={setField} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Cancer (specify type/details)"><Input value={v("cancerSpecify")} onChange={s("cancerSpecify")} /></Field>
              <Field label="Kidney disorder - On dialysis? / Type / Year started"><Input value={v("dialysisDetails")} onChange={s("dialysisDetails")} placeholder="No/Yes; type; year started" /></Field>
              <Field label="Previous hospitalization details / date"><Input value={v("hospitalizationDetails")} onChange={s("hospitalizationDetails")} /></Field>
              <Field label="Previous surgery details / date"><Input value={v("surgeryDetails")} onChange={s("surgeryDetails")} /></Field>
              <Field label="Previous accident/injury details / date"><Input value={v("accidentDetails")} onChange={s("accidentDetails")} /></Field>
              <Field label="Other condition details / date"><Input value={v("otherPmhDetails")} onChange={s("otherPmhDetails")} /></Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Allergies (Food)"><Select value={v("allergiesFood")} onChange={s("allergiesFood")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
              <Field label="Food allergy (specify)"><Input value={v("allergiesFoodSpecify")} onChange={s("allergiesFoodSpecify")} /></Field>
              <Field label="Allergies (Medication)"><Select value={v("allergiesMedication")} onChange={s("allergiesMedication")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
              <Field label="Medication allergy (specify)"><Input value={v("allergiesMedicationSpecify")} onChange={s("allergiesMedicationSpecify")} /></Field>
              <Field label="Other allergies (specify)" className="md:col-span-2"><Input value={v("allergiesOthers")} onChange={s("allergiesOthers")} /></Field>
            </div>
          </div>
        </FormSection>

        <FormSection title="Current medications / immunization">
          <Field label="Current Medications Taken" className="md:col-span-2"><Textarea rows={2} value={v("currentMeds")} onChange={s("currentMeds")} placeholder="None or list medications (PNDF molecules)" /></Field>
          <Field label="Others (non-PNDF medications)" className="md:col-span-2 xl:col-span-1"><Textarea rows={2} value={v("otherMeds")} onChange={s("otherMeds")} /></Field>
          <Field label="Immunization History" className="md:col-span-2">
            <Select value={v("immunizationHistory")} onChange={s("immunizationHistory")}><option value="">Select</option><option>None</option><option>Unrecalled Immunization history</option><option>Complete Immunization with Booster (based on DOH-EPI recommendation)</option><option>Incomplete Immunization History and/or Booster during childhood</option></Select>
          </Field>
        </FormSection>

        <FormSection title="3. Family Medical History" description="Check if present among first-degree relatives.">
          <div className="md:col-span-2 xl:col-span-3 space-y-3">
            <Checks items={fmh} prefix="fmh" values={values} setField={setField} />
            <Field label="Cancer / allergies details"><Input value={v("fmhDetails")} onChange={s("fmhDetails")} /></Field>
          </div>
        </FormSection>

        <FormSection title="4. Personal / Social History">
          <Field label="Smoking History"><Select value={v("smokingHistory")} onChange={s("smokingHistory")}><option value="">Select</option><option>Never used (tobacco/vape)</option><option>Exposure to secondhand smoke</option><option>Former tobacco user (stopped &gt; 1 yr)</option><option>Current tobacco smoker</option><option>Current Vape User</option><option>Former Vape User</option></Select></Field>
          <Field label="Alcohol Consumption"><Select value={v("alcoholConsumption")} onChange={s("alcoholConsumption")}><option value="">Select</option><option>Never consumed</option><option>Current Alcohol Beverage Drinker - Occasional/Light</option><option>Current Alcohol Beverage Drinker - Binge drinker</option><option>Former Alcoholic Beverage Drinker</option></Select></Field>
          <Field label="Substance Abuse"><Select value={v("substanceAbuse")} onChange={s("substanceAbuse")}><option value="">Select</option><option>Never consumed</option><option>History of recreational drug intake (stopped &gt; 1 yr)</option><option>Current recreational drug user</option><option>Non-user, with family/housemate as recreational drug user</option></Select></Field>
          <Field label="Types of Alcohol / Substance details" className="md:col-span-2"><Input value={v("alcoholTypes")} onChange={s("alcoholTypes")} /></Field>
          <Field label="No. of Years of Alcohol Intake"><Input value={v("alcoholYears")} onChange={s("alcoholYears")} /></Field>
          <Field label="No. of Glasses per day / Frequency"><Input value={v("alcoholGlassesPerDay")} onChange={s("alcoholGlassesPerDay")} placeholder="Glasses per day / times per week" /></Field>
          <Field label="Diet / Nutrition" className="md:col-span-2"><Textarea rows={2} value={v("dietNutrition")} onChange={s("dietNutrition")} placeholder="Well-balanced diet, high sugar/fat/salt, low fiber, breastfeeding, etc." /></Field>
          <Field label="Physical Activity"><Select value={v("physicalActivity")} onChange={s("physicalActivity")}><option value="">Select</option><option>No</option><option>Yes (meets recommended activity)</option></Select></Field>
          <Field label="Use of fluoride toothpaste"><Select value={v("fluorideToothpaste")} onChange={s("fluorideToothpaste")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Dental check-up"><Select value={v("dentalCheckup")} onChange={s("dentalCheckup")}><option value="">Select</option><option>None</option><option>Unrecalled</option><option>Yes</option></Select></Field>
          <Field label="Year of last dental check-up"><Input value={v("dentalCheckupYear")} onChange={s("dentalCheckupYear")} /></Field>
          <Field label="Mental Health or Traumatic Life Events" className="md:col-span-2"><Textarea rows={2} value={v("mentalHealth")} onChange={s("mentalHealth")} placeholder="None, intimate partner/gender-based violence, maltreatment/neglect, bullying, depression, anxiety, history of suicide attempt/self-harm, others" /></Field>
        </FormSection>

        <FormSection title="5. Obstetrics and Gynecological History (For Females Only)">
          <Field label="Menarche"><Select value={v("menarche")} onChange={s("menarche")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Menarche age"><Input value={v("menarcheAge")} onChange={s("menarcheAge")} /></Field>
          <Field label="Menopause"><Select value={v("menopause")} onChange={s("menopause")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Menopause age"><Input value={v("menopauseAge")} onChange={s("menopauseAge")} /></Field>
          <Field label="LMP"><Select value={v("lmp")} onChange={s("lmp")}><option value="">Select</option><option>Not Applicable</option><option>Yes</option></Select></Field>
          <Field label="LMP date"><Input type="date" value={v("lmpDate")} onChange={s("lmpDate")} /></Field>
          <Field label="Contraceptive use"><Input value={v("contraceptiveUse")} onChange={s("contraceptiveUse")} placeholder="Not applicable / without / wants to start / with" /></Field>
          <Field label="Contraceptive details"><Input value={v("contraceptiveDetail")} onChange={s("contraceptiveDetail")} /></Field>
          <Field label="Ever been pregnant?"><Select value={v("everPregnant")} onChange={s("everPregnant")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Currently pregnant?"><Select value={v("currentlyPregnant")} onChange={s("currentlyPregnant")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Prenatal check-ups"><Select value={v("prenatalVisits")} onChange={s("prenatalVisits")}><option value="">Select</option><option>&lt; 8 visits</option><option>&gt; 8 visits</option></Select></Field>
          <Field label="OB Score G"><Input value={v("obG")} onChange={s("obG")} /></Field>
          <Field label="P"><Input value={v("obP")} onChange={s("obP")} /></Field>
          <Field label="T / P / A / L"><Input value={v("obT")} onChange={s("obT")} placeholder="T, P, A, L" /></Field>
          <Field label="AOG"><Input value={v("aog")} onChange={s("aog")} /></Field>
          <Field label="EDD"><Input value={v("edd")} onChange={s("edd")} /></Field>
        </FormSection>

        <FormSection title="6. Vital Signs and Anthropometric Measurements">
          <Field label="General Survey" className="md:col-span-2 xl:col-span-3"><Input value={v("generalSurvey")} onChange={s("generalSurvey")} placeholder="Conscious, coherent, not in cardiorespiratory distress, oriented, others" /></Field>
          <Field label="BP Systolic (mmHg)"><Input value={v("bpSystolic")} onChange={s("bpSystolic")} /></Field>
          <Field label="BP Diastolic (mmHg)"><Input value={v("bpDiastolic")} onChange={s("bpDiastolic")} /></Field>
          <Field label="Heart Rate (per min)"><Input value={v("heartRate")} onChange={s("heartRate")} /></Field>
          <Field label="Respiratory Rate (per min)"><Input value={v("respiratoryRate")} onChange={s("respiratoryRate")} /></Field>
          <Field label="Temperature (°C)"><Input value={v("temperature")} onChange={s("temperature")} /></Field>
          <Field label="Weight (kg) - Adult"><Input value={v("weightKg")} onChange={s("weightKg")} /></Field>
          <Field label="Height (cm) - Adult"><Input value={v("heightCm")} onChange={s("heightCm")} /></Field>
          <Field label="BMI (kg/m2)"><Input value={v("bmi")} onChange={s("bmi")} /></Field>
          <Field label="Waist Circumference (cm)"><Input value={v("waistCm")} onChange={s("waistCm")} /></Field>
          <Field label="Mid-Upper Arm Circumference (cm)"><Input value={v("muacCm")} onChange={s("muacCm")} /></Field>
          <Field label="Pediatric Weight (grams)"><Input value={v("pWeight")} onChange={s("pWeight")} /></Field>
          <Field label="Pediatric Length/Height (cm)"><Input value={v("pLengthHeight")} onChange={s("pLengthHeight")} /></Field>
          <Field label="Pediatric Head Circumference (cm, 0-2 y/o)"><Input value={v("pHeadCirc")} onChange={s("pHeadCirc")} /></Field>
          <Field label="Pediatric MUAC (cm, 6 mo-5 y/o)"><Input value={v("pMuac")} onChange={s("pMuac")} /></Field>
          <Field label="Pediatric Skinfold / Waist / Hip"><Input value={v("pSkinfold")} onChange={s("pSkinfold")} placeholder="Skinfold; Waist; Hip" /></Field>
          <Field label="Facilitated by (Name and Signature)"><Input value={v("facilitatorName")} onChange={s("facilitatorName")} /></Field>
          <Field label="Facilitator Role"><Select value={v("facilitatorRole")} onChange={s("facilitatorRole")}><option value="">Select</option><option>Physician</option><option>Healthcare Professional (Nurse, Midwife, BHW, etc.)</option></Select></Field>
        </FormSection>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={reset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
