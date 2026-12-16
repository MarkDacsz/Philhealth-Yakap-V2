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

const pmh = ["None","Diabetes Mellitus","Hypertension","Heart disease","Stroke","Vision Problems","Hearing Problems","Thyroid disorders","Skin Diseases","Bleeding Disorders","Autoimmune Disorders","Liver Diseases","Kidney disorders","Cancer","Sexually Transmitted Infections","Previous Hospitalization/s","Previous Surgery/s","Previous Accident/s or Injury/s","Others","Congenital Disorders","Bronchial asthma","COPD/emphysema/ bronchitis","Tuberculosis","Mental, Neurological, and Substance abuse condition"];
const fmh = ["None","Diabetes Mellitus","Hypertension","Heart disease","Stroke","Vision Problems","Hearing Problems","Thyroid disorders","Skin Diseases","Bleeding Disorders","Autoimmune Disorders","Congenital Disorders","Bronchial asthma","COPD/emphysema/ bronchitis","Tuberculosis","Liver Diseases","Kidney disorders","Sexually Transmitted Infections","Mental, Neurological, and Substance abuse condition","Cancer","Allergies (Food and/or Medication)"];
const rosCats = {
  General:["None","Unintentional weight loss","Unexplained fever >1 wk.","Easy bruisability/bleeding","Chills or Night sweats","Fatigue","Enlarged lymph nodes/mass","Others"],
  Skin:["None","Changes in hair/nails/skin","Itching","Change in color","Rash","Dryness","Others"],
  HEENT:["None","Blurring of vision","Eye itchiness","Floaters/glare","Tearing/eye discharge","Hearing changes","Nasal discharge","Ear discharge or pain","Eye redness/pain","Nose bleed","Gum bleeding","Difficulty swallowing","Hoarseness","Sore throat","Toothache","Others"],
  Cardiorespiratory:["None","Cough","Cough with blood","Wheezing","Difficulty breathing while lying down","Palpitations","Chest pain","Dyspnea","Others"],
  Gastrointestinal:["None","Abdominal pain","Abdominal enlargement","Nausea","Vomiting","Hematemesis","Diarrhea","Constipation","Polyphagia","Polydipsia","Bloody stool","Melena","Others"],
  Genitourinary:["None","Vaginal/penile discharge","Vaginal/penile bleeding","Dyspareunia","Increased urinary frequency","Urinary Incontinence","Decreased stream","Dysuria","Polyuria","Nocturia","Hematuria","Passing of urinary stones","Oliguria","Others"],
  Musculoskeletal:["None","Myalgia","Stiffness","Joint pain","Changes/difficulty in motion","Bone pain","Others"],
  Neurological:["None","Headache","Seizures/convulsions","Difficulty in Communicating","Dizziness","Numbness","Fainting episodes","Others"],
  "Psychiatric or Neuro-developmental":["None","Problems in concentration","Difficulty keeping up with peers or carrying out daily activities","Disruptive/frequent rule breaking","Easily distracted","Excessive overactivity","Difficulty in social interactions","Sleeping Difficulties","Physical aggression","Excessive fears, guilt, sadness, anger","Extreme changes in eating habits","Extreme mood changes","Hallucinations","Impulsivity","Frequent or severe tantrums","Suicidal urges","Others"],
};

function Checks({ items, prefix, values, setField }) {
  return <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{items.map((item)=>{ const key=`${prefix}_${item}`; return <label key={key} className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[key]} onChange={(e)=>setField(key,e.target.checked)} /><span>{item}</span></label>; })}</div>;
}

export default function GeneralConsultationAnnexPage() {
  const init = { ...commonInitialValues, appointmentType:"", chiefComplaint:"", chiefComplaintDetails:"", hpi:"",
    allergiesFood:"No", allergiesFoodSpecify:"", allergiesMedication:"No", allergiesMedicationSpecify:"", allergiesOthers:"", currentMeds:"", otherMeds:"", immunizationHistory:"",
    pmhCancerSpecify:"", pmhDialysis:"", pmhHospitalization:"", pmhSurgery:"", pmhAccident:"", pmhOther:"", fmhDetails:"",
    smokingHistory:"", alcoholConsumption:"", alcoholTypes:"", alcoholYears:"", alcoholGlassesPerDay:"", alcoholFrequency:"", substanceAbuse:"", dietNutrition:"", physicalActivity:"", fluorideToothpaste:"", dentalCheckup:"", dentalCheckupYear:"", neighborhoodDiseases:"", mentalHealthText:"",
    sexualApplicable:"", sexualConsent:"", sexualHistory:"", stiHistory:"", ageFirstSex:"", maleSex:"No", maleRecentAnal:"", maleRecentCondomless:"", femaleSex:"No", femaleRecentAnal:"", femaleRecentCondomless:"", sexMultiplePartners:false, sexInjectedDrugs:false, sexUnderInfluence:false, sexBloodTransfusion:false, sexAssaultExposure:false, sexOccupationExposure:false, sexOtherConcerns:"",
    generalSurvey:"", bpSystolic:"", bpDiastolic:"", heartRate:"", respiratoryRate:"", temperature:"", weightKg:"", heightCm:"", bmi:"", waistCm:"", muacCm:"", pWeight:"", pLengthHeight:"", pBmi:"", pHeadCirc:"", pMuac:"", pSkinfold:"", pWaist:"", pHip:"", vaOd:"", vaOs:"", vaOu:"", vaOdCorr:"", vaOsCorr:"", vaOuCorr:"",
    peHeent:[], peChest:[], peHeart:[], peAbdomen:[], peSkinExt:[], peGu:"", peRectal:"", peNeuro:[], peOthers:"",
    primaryDiagnosis:"", primaryIcd10:"", otherDiagnosis:"", otherIcd10:"", specificDxHypertension:false, specificDxDiabetes:false, specificDxTb:false,
    counseling:[], vaccineName:"", vaccineDate:"", adultScreening:[], pediatricScreening:[], prenatalScreening:[], cancerScreening:"No", cancerScreeningItems:[], diagnosticServices:"No", medicationPrescription:"No", referral:"No", otherMedicalAdvice:"", followUp:"No", followUpOn:"", followUpReason:"", followUpVaccineName:"", followUpVaccineDate:"",
  };
  pmh.forEach(i=>init[`pmh_${i}`]=false); fmh.forEach(i=>init[`fmh_${i}`]=false);
  Object.entries(rosCats).forEach(([cat,items])=>items.forEach(i=>init[`ros_${cat}_${i}`]=false));
  const { values, setField, reset, submitted, setSubmitted } = useFormState(init);
  const v=(n)=>values[n] ?? ""; const s=(n)=>(e)=>setField(n,e.target.value);
  const toggleArr=(name,item)=>{ const arr=values[name]||[]; setField(name, arr.includes(item)?arr.filter(x=>x!==item):[...arr,item]); };
  const onSubmit=(e)=>{e.preventDefault(); setSubmitted(true); window.scrollTo({top:0,behavior:"smooth"});};
  const checkArr=(name,item)=>(<label key={item} className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={(values[name]||[]).includes(item)} onChange={()=>toggleArr(name,item)} /><span>{item}</span></label>);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="General Consultation Form (Annex)" description="Fill out the complete general consultation form based on the PhilHealth-YAKAP annex (FINAL General Consultation Forms as of JULY, 2026)." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FormSection title="Appointment / Visit Type"><Field label="Visit type"><Select value={v("appointmentType")} onChange={s("appointmentType")}><option value="">Select</option><option>With Appointment</option><option>Walk-In Patient</option></Select></Field></FormSection>
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        <FormSection title="2. Subjective Data" description="Chief complaint and history of present illness.">
          <Field label="Reason for consult"><Select value={v("chiefComplaint")} onChange={s("chiefComplaint")}><option value="">Select</option><option>General Check-up / Well-consult</option><option>Follow-up Consultation/s</option><option>Antenatal Consultation / Gynecological Consultation / Post-Natal Consultation</option><option>For Consultation (with specific health concern)</option></Select></Field>
          <Field label="Chief complaint / reason details" className="md:col-span-2"><Textarea rows={2} value={v("chiefComplaintDetails")} onChange={s("chiefComplaintDetails")} /></Field>
          <Field label="B. History of Present Illness (write all necessary information)" className="md:col-span-2 xl:col-span-3"><Textarea rows={4} value={v("hpi")} onChange={s("hpi")} /></Field>
        </FormSection>

        <FormSection title="C. Patient's Past Medical History (Medical and Surgical)">
          <div className="md:col-span-2 xl:col-span-3 space-y-3">
            <Checks items={pmh} prefix="pmh" values={values} setField={setField} />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Cancer (specify)"><Input value={v("pmhCancerSpecify")} onChange={s("pmhCancerSpecify")} /></Field>
              <Field label="Kidney disorder - dialysis / type / year started"><Input value={v("pmhDialysis")} onChange={s("pmhDialysis")} /></Field>
              <Field label="Previous hospitalization details / date"><Input value={v("pmhHospitalization")} onChange={s("pmhHospitalization")} /></Field>
              <Field label="Previous surgery details / date"><Input value={v("pmhSurgery")} onChange={s("pmhSurgery")} /></Field>
              <Field label="Previous accident/injury details / date"><Input value={v("pmhAccident")} onChange={s("pmhAccident")} /></Field>
              <Field label="Other condition details / date"><Input value={v("pmhOther")} onChange={s("pmhOther")} /></Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2 border-t border-slate-100 pt-3">
              <Field label="Allergies (Food)"><Select value={v("allergiesFood")} onChange={s("allergiesFood")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="Food allergy specify"><Input value={v("allergiesFoodSpecify")} onChange={s("allergiesFoodSpecify")} /></Field>
              <Field label="Allergies (Medication)"><Select value={v("allergiesMedication")} onChange={s("allergiesMedication")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="Medication allergy specify"><Input value={v("allergiesMedicationSpecify")} onChange={s("allergiesMedicationSpecify")} /></Field>
              <Field label="Other allergies" className="md:col-span-2"><Input value={v("allergiesOthers")} onChange={s("allergiesOthers")} /></Field>
            </div>
            <Field label="Current Medications Taken" className="md:col-span-2"><Textarea rows={2} value={v("currentMeds")} onChange={s("currentMeds")} placeholder="None or list medications (PNDF molecules)" /></Field>
            <Field label="Others (non-PNDF medications)"><Textarea rows={2} value={v("otherMeds")} onChange={s("otherMeds")} /></Field>
            <Field label="Immunization History"><Select value={v("immunizationHistory")} onChange={s("immunizationHistory")}><option value="">Select</option><option>None</option><option>Unrecalled Immunization history</option><option>Complete Immunization with Booster (based on DOH-EPI recommendation)</option><option>Incomplete Immunization History and/or Booster during childhood</option></Select></Field>
          </div>
        </FormSection>

        <FormSection title="D. Family Medical History" description="Check if present among first-degree relatives.">
          <div className="md:col-span-2 xl:col-span-3 space-y-3">
            <Checks items={fmh} prefix="fmh" values={values} setField={setField} />
            <Field label="Cancer / allergy details"><Input value={v("fmhDetails")} onChange={s("fmhDetails")} /></Field>
          </div>
        </FormSection>

        <FormSection title="E. Personal / Social History">
          <Field label="Smoking History"><Select value={v("smokingHistory")} onChange={s("smokingHistory")}><option value="">Select</option><option>Never used (tobacco/vape)</option><option>Exposure to secondhand smoke</option><option>Former tobacco user (stopped smoking &gt;1 yr.)</option><option>Current tobacco smoker</option><option>Current Vape User</option><option>Former Vape User</option></Select></Field>
          <Field label="Alcohol Consumption"><Select value={v("alcoholConsumption")} onChange={s("alcoholConsumption")}><option value="">Select</option><option>Never consumed</option><option>Current Alcohol Beverage Drinker - Occasional/Light Drinker</option><option>Current Alcohol Beverage Drinker - Binge drinker</option><option>Former Alcoholic Beverage Drinker</option></Select></Field>
          <Field label="Substance Abuse"><Select value={v("substanceAbuse")} onChange={s("substanceAbuse")}><option value="">Select</option><option>Never consumed</option><option>History of recreational drug intake (stopped using &gt;1 yr.)</option><option>Current recreational drug user</option><option>Non-user, with recreational drug user family member/housemate</option></Select></Field>
          <Field label="Types of Alcohol / Substance details" className="md:col-span-2"><Input value={v("alcoholTypes")} onChange={s("alcoholTypes")} /></Field>
          <Field label="No. of Years of Alcohol Intake"><Input value={v("alcoholYears")} onChange={s("alcoholYears")} /></Field>
          <Field label="No. of Glasses per day / Frequency per week"><Input value={v("alcoholGlassesPerDay")} onChange={s("alcoholGlassesPerDay")} /></Field>
          <Field label="Diet / Nutrition" className="md:col-span-2"><Textarea rows={2} value={v("dietNutrition")} onChange={s("dietNutrition")} placeholder="Well-balanced diet, high sugar/fat/salt, low fiber, breastfeeding, etc." /></Field>
          <Field label="Physical Activity"><Select value={v("physicalActivity")} onChange={s("physicalActivity")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Use of fluoride toothpaste"><Select value={v("fluorideToothpaste")} onChange={s("fluorideToothpaste")}><option value="">Select</option><option>No</option><option>Yes</option></Select></Field>
          <Field label="Dental check-up / year of last check-up"><Input value={v("dentalCheckup")} onChange={s("dentalCheckup")} placeholder="None / Unrecalled / Yes (year)" /></Field>
          <Field label="Disease/s prevalent in Neighborhood"><Input value={v("neighborhoodDiseases")} onChange={s("neighborhoodDiseases")} /></Field>
          <Field label="Mental Health or Traumatic Life Events" className="md:col-span-2"><Textarea rows={2} value={v("mentalHealthText")} onChange={s("mentalHealthText")} placeholder="None, intimate partner/gender-based violence, maltreatment/neglect, bullying, depression, anxiety, history of suicide attempt/self-harm, others" /></Field>
        </FormSection>

        <FormSection title="F. Sexual History" description="Ask for assent & consent; assure confidentiality.">
          <Field label="Applicable?"><Select value={v("sexualApplicable")} onChange={s("sexualApplicable")}><option value="">Select</option><option>Applicable</option><option>Not applicable</option></Select></Field>
          <Field label="Consent"><Select value={v("sexualConsent")} onChange={s("sexualConsent")}><option value="">Select</option><option>With Consent</option><option>Did not Consent</option></Select></Field>
          <Field label="History of Sexual Activity"><Select value={v("sexualHistory")} onChange={s("sexualHistory")}><option value="">Select</option><option>None</option><option>Yes</option></Select></Field>
          <Field label="Age of first sexual contact"><Input value={v("ageFirstSex")} onChange={s("ageFirstSex")} /></Field>
          <Field label="History of STIs"><Input value={v("stiHistory")} onChange={s("stiHistory")} placeholder="No / Yes, specify" /></Field>
          <Field label="Sex with a male partner"><Select value={v("maleSex")} onChange={s("maleSex")}><option>No</option><option>Yes</option></Select></Field>
          <Field label="Sex with a female partner"><Select value={v("femaleSex")} onChange={s("femaleSex")}><option>No</option><option>Yes</option></Select></Field>
          <div className="md:col-span-2 xl:col-span-3 grid gap-2 sm:grid-cols-2">
            {[["sexMultiplePartners","Has multiple sexual partners"],["sexInjectedDrugs","Has used injected drugs using shared needles"],["sexUnderInfluence","Has had sex under the influence of drugs"],["sexBloodTransfusion","Has received a blood transfusion"],["sexAssaultExposure","Has a potential exposure due to sexual assault"],["sexOccupationExposure","Has a potential exposure due to occupation"]].map(([k,label]) => <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[k]} onChange={(e)=>setField(k,e.target.checked)} />{label}</label>)}
          </div>
          <Field label="Other sexual and reproductive health concerns" className="md:col-span-2 xl:col-span-3"><Input value={v("sexOtherConcerns")} onChange={s("sexOtherConcerns")} /></Field>
        </FormSection>

        <FormSection title="G. Review of Systems" description="Check all that apply; select at least one per category.">
          <div className="md:col-span-2 xl:col-span-3 space-y-5">
            {Object.entries(rosCats).map(([cat, items]) => (<div key={cat}><p className="mb-2 text-sm font-semibold text-slate-800">{cat}</p><Checks items={items} prefix={`ros_${cat}`} values={values} setField={setField} /></div>))}
          </div>
        </FormSection>

        <FormSection title="3. Objective Data - Vital Signs and Anthropometric Measurements">
          <Field label="General Survey" className="md:col-span-2 xl:col-span-3"><Input value={v("generalSurvey")} onChange={s("generalSurvey")} placeholder="Conscious, coherent, not in cardiorespiratory distress, oriented to date/place/time, others" /></Field>
          <Field label="BP Systolic (mmHg)"><Input value={v("bpSystolic")} onChange={s("bpSystolic")} /></Field>
          <Field label="BP Diastolic (mmHg)"><Input value={v("bpDiastolic")} onChange={s("bpDiastolic")} /></Field>
          <Field label="Heart Rate (per min)"><Input value={v("heartRate")} onChange={s("heartRate")} /></Field>
          <Field label="Respiratory Rate (per min)"><Input value={v("respiratoryRate")} onChange={s("respiratoryRate")} /></Field>
          <Field label="Temperature (°C)"><Input value={v("temperature")} onChange={s("temperature")} /></Field>
          <Field label="Weight (kg) - Adult"><Input value={v("weightKg")} onChange={s("weightKg")} /></Field>
          <Field label="Height (cm) - Adult"><Input value={v("heightCm")} onChange={s("heightCm")} /></Field>
          <Field label="BMI (kg/m2)"><Input value={v("bmi")} onChange={s("bmi")} /></Field>
          <Field label="Waist Circumference (cm)"><Input value={v("waistCm")} onChange={s("waistCm")} /></Field>
          <Field label="MUAC (cm)"><Input value={v("muacCm")} onChange={s("muacCm")} /></Field>
          <Field label="Pediatric Weight (grams)"><Input value={v("pWeight")} onChange={s("pWeight")} /></Field>
          <Field label="Pediatric Length/Height (cm)"><Input value={v("pLengthHeight")} onChange={s("pLengthHeight")} /></Field>
          <Field label="Pediatric Head Circumference (cm)"><Input value={v("pHeadCirc")} onChange={s("pHeadCirc")} /></Field>
          <Field label="Visual Acuity OD / OS / OU"><Input value={v("vaOd")} onChange={s("vaOd")} placeholder="OD / OS / OU" /></Field>
        </FormSection>

        <FormSection title="Physical Examination" description="Consider performing only if indicated.">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            {[
              ["A. HEENT","peHeent",["Essentially normal","Abnormal pupillary reaction","Cervical lymphadenopathy","Dry mucous membrane","Icteric sclerae","Pale conjunctivae","Sunken eyeballs","Sunken fontanelle","Others"]],
              ["B. Chest/Breast/Lungs","peChest",["Essentially normal","Asymmetrical chest expansion","Decreased breath sounds","Wheezes","Rales/crackles/rhonchi","Intercostal rib/clavicular retraction","Breast mass","Nipple discharge","Lumps/swelling in armpit/axilla","Others"]],
              ["C. Heart","peHeart",["Essentially normal","Displaced apex beat","Heaves and/or thrills","Pericardial bulge","Irregular rhythm","Muffled heart sounds","Murmur","Others"]],
              ["D. Abdomen","peAbdomen",["Essentially normal","Abdominal rigidity","Abdomen tenderness","Hyperactive bowel sounds","Palpable mass(es)","Tympanitic/dull abdomen","Others"]],
              ["E. Skin & Extremities","peSkinExt",["Essentially normal","Clubbing","Cold clammy skin","Cyanosis/mottled skin","Edema/swelling","Decreased mobility","Pale nailbeds","Poor skin turgor","Rashes/petechiae","Weak pulses","Others"]],
              ["H. Neurological Examination","peNeuro",["Essentially normal","Abnormal gait","Abnormal position sense","Abnormal/decreased sensation","Abnormal reflex(es)","Poor/altered memory","Poor muscle tone/strength","Poor coordination","Others"]],
            ].map(([title,name,items]) => (<div key={name}><p className="mb-2 text-sm font-semibold text-slate-800">{title}</p><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{items.map((item)=>(<label key={item} className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={(values[name]||[]).includes(item)} onChange={()=>toggleArr(name,item)} /><span>{item}</span></label>))}</div></div>))}
            <Field label="F. Genitourinary (if done)"><Input value={v("peGu")} onChange={s("peGu")} /></Field>
            <Field label="G. Digital Rectal Examination (if done)"><Input value={v("peRectal")} onChange={s("peRectal")} /></Field>
            <Field label="Other PE notes" className="md:col-span-2"><Textarea rows={2} value={v("peOthers")} onChange={s("peOthers")} /></Field>
          </div>
        </FormSection>

        <FormSection title="Assessment / Diagnosis">
          <Field label="Primary Diagnosis" className="md:col-span-2"><Textarea rows={2} value={v("primaryDiagnosis")} onChange={s("primaryDiagnosis")} /></Field>
          <Field label="Diagnosis (ICD-10)"><Input value={v("primaryIcd10")} onChange={s("primaryIcd10")} /></Field>
          <Field label="Other Diagnosis" className="md:col-span-2"><Textarea rows={2} value={v("otherDiagnosis")} onChange={s("otherDiagnosis")} /></Field>
          <Field label="Other Diagnosis (ICD-10)"><Input value={v("otherIcd10")} onChange={s("otherIcd10")} /></Field>
          <div className="md:col-span-2 xl:col-span-3 flex flex-wrap gap-4">
            {[["specificDxHypertension","Hypertension"],["specificDxDiabetes","Diabetes Mellitus"],["specificDxTb","Pulmonary Tuberculosis"]].map(([k,l])=><label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[k]} onChange={(e)=>setField(k,e.target.checked)} />{l}</label>)}
          </div>
        </FormSection>

        <FormSection title="Plan / Management">
          <div className="md:col-span-2 xl:col-span-3 space-y-4">
            <div><p className="mb-2 text-sm font-semibold text-slate-800">A. Counseling and Health Education</p><div className="grid gap-2 sm:grid-cols-2">{["Healthy diet and proper nutrition","Weight management","Adequate physical activity and exercise","Healthy sleeping habits","Avoiding/cessation of harmful use of alcohol, tobacco smoking, vaping, and illicit substances","Reducing screen time","Personal hygiene and dental care","Injury prevention measures","Safe sexual practices and reproductive health","Self-care and mental health advice","Appropriate health seeking behaviors","Adherence to maintenance medications (as applicable)","Routine vaccination"].map(i=>checkArr("counseling",i))}</div><div className="mt-3 grid gap-4 md:grid-cols-2 max-w-2xl"><Field label="Vaccine Name"><Input value={v("vaccineName")} onChange={s("vaccineName")} /></Field><Field label="Date Given"><Input type="date" value={v("vaccineDate")} onChange={s("vaccineDate")} /></Field></div></div>
            <div className="border-t border-slate-100 pt-3"><p className="mb-2 text-sm font-semibold text-slate-800">B. For All Adults (Routine Screening Plan)</p><div className="grid gap-2 sm:grid-cols-2">{["Chest x-ray (at least yearly)","CVD Risk Assessment","Caries Risk Assessment (Dental referral)","Fasting Blood Sugar (FBS) OR OGTT OR HbA1C (>40 y/o)","Mammography q1-2 years (50-59 female)","Biennial clinical breast exam","HPV testing q5 yrs / Pap Smear q3 yrs / VIA q3 yrs (30-65 female)","Annual FOBT or FIT (>=50) / Colonoscopy if positive","Biennial Digital Rectal Exam / PSA Test (50-59 male)"].map(i=>checkArr("adultScreening",i))}</div></div>
            <div className="border-t border-slate-100 pt-3"><p className="mb-2 text-sm font-semibold text-slate-800">C. For Pediatric / Adolescents</p><div className="grid gap-2 sm:grid-cols-2">{["Annual oral screening and caries risk assessment (5 to <10 y/o)","Color testing and vision testing (5 to <10 y/o)","Annual Chest x-ray for >15 years old","Biannual PHQ-9 screening tool","Caries Risk Assessment (Dental referral)","CBC with RBC Indices","Fasting Blood Sugar (FBS) OR 75-g OGTT","Lipid profile","HIV Rapid Diagnostic Test","Hepatitis B test","Syphilis test","MTB test","Filaria test strip","Malaria RDT"].map(i=>checkArr("pediatricScreening",i))}</div></div>
            <div className="border-t border-slate-100 pt-3"><p className="mb-2 text-sm font-semibold text-slate-800">D. Prenatal/Antenatal Screening Services</p><div className="grid gap-2 sm:grid-cols-2">{["CBC/Hgb, Blood Typing","Urine HCG Pregnancy Test","TB screening","Urinalysis","Fecalysis","Acetic Acid Wash","Test for Syphilis","HIV test","Hep B and/or C","Other STI as advised","Vaccine as advised","BP measurement, monitoring","Routine retinal assessment","Pap smear","Ultrasound (prenatal)","75-g OGTT test","FBS test and/or HbA1c test, as advised"].map(i=>checkArr("prenatalScreening",i))}</div></div>
            <div className="border-t border-slate-100 pt-3 grid gap-4 md:grid-cols-2">
              <Field label="E. Cancer Screening Tests"><Select value={v("cancerScreening")} onChange={s("cancerScreening")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="F. For Diagnostic Services"><Select value={v("diagnosticServices")} onChange={s("diagnosticServices")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="G. Medication Prescription"><Select value={v("medicationPrescription")} onChange={s("medicationPrescription")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="H. Referral"><Select value={v("referral")} onChange={s("referral")}><option>No</option><option>Yes</option></Select></Field>
            </div>
            {v("cancerScreening")==="Yes" && <div className="grid gap-2 sm:grid-cols-2">{["Fecal Occult Blood Test (FOBT)","Fecal Immunohistochemical Test (FIT)","AFP (Alpha Fetoprotein)","Pap Smear Cytology","Breast Ultrasound","Liver Ultrasound","Mammography","Colonoscopy"].map(i=>checkArr("cancerScreeningItems",i))}</div>}
            <Field label="Other Medical Advice" className="md:col-span-2"><Textarea rows={2} value={v("otherMedicalAdvice")} onChange={s("otherMedicalAdvice")} /></Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="I. Follow up"><Select value={v("followUp")} onChange={s("followUp")}><option>No</option><option>Yes</option></Select></Field>
              <Field label="Follow up on"><Input value={v("followUpOn")} onChange={s("followUpOn")} /></Field>
              <Field label="Reason for follow up" className="md:col-span-2"><Input value={v("followUpReason")} onChange={s("followUpReason")} /></Field>
              <Field label="Follow-up Immunization Vaccine Name"><Input value={v("followUpVaccineName")} onChange={s("followUpVaccineName")} /></Field>
              <Field label="Next Vaccination Schedule Date"><Input type="date" value={v("followUpVaccineDate")} onChange={s("followUpVaccineDate")} /></Field>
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
