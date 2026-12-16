import { RotateCcw, ClipboardList } from "lucide-react";
import PageHeader from "../../../components/common/PageHeader";
import Badge from "../../../components/ui/Badge";
import Button from "../../../components/ui/Button";
import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";
import FormSection from "../../../components/ui/FormSection";
import { FacilityBlock, PatientBlock, MinorGuardianBlock, SignatoryBlock, commonInitialValues } from "../components/PatientFacilityBlock";
import { useFormState } from "../hooks/useFormState";

const sections = [
  { key:"home", title:"Home", guide:"With whom do you live? Describe your home situation. Are there any problems within your family that directly or indirectly concerns you?", flags:["Conflicted/negative relationship with parent(s)/guardian","Absent or excessive rules or supervision","Poor communication","Caring adults cannot be identified","Uncomfortable asking parent(s)/guardian(s) for help","No access to potable water and/or no comfort room","Exposure to hazardous chemicals or wastes","Exposure to dangerous weapons"] },
  { key:"education", title:"Education / Employment", guide:"How are things for you at school/work? Are you having failures or problems? How is your relationship with teachers, fellow classmates or employees?", flags:["Belief that school is boring, useless, and/or unsafe","Isolated, disengaged, or discriminated in school","Belief that teachers and school mistreat him/her","Low or extremely high academic expectations from parent(s)/guardian(s)","Poor school performance/attendance/grades","Education is not seen as part of her/his future life","20 hours or more per week of work"] },
  { key:"eating", title:"Eating", guide:"On a normal day, how many meals do you have? What do you eat? Has somebody pointed out that you have gained weight or lost weight?", flags:["Extreme dissatisfaction with appearance or weight","Inadequate nutrition (high sugar, high fat/high salt, and/or low fiber)","Inadequate sleep","Excessive preoccupation with diet"] },
  { key:"activities", title:"Activities", guide:"What do you do in your free time? Whom do you spend your time with? Do you participate in sports activities or exercise regularly?", flags:["Sedentary (does not achieve at least 30 min/day for 5 days a week)","Lack of supervision in school or after school","Engaged in risky and/or harmful behaviors","Isolated or disconnected from peers/community/family","Overscheduled and without down time","Inadequate sleep"] },
  { key:"drugs", title:"Drugs / Smoking / Alcohol", guide:"Have you ever used tobacco/vape? Alcohol? Other substances? If YES, are you using them currently? How much? How heavily?", flags:["Substance use by peers","Substance use by parent(s)/family member(s)/guardian(s)","Early, intense, and/or consistent substance involvement","History of recreational drug intake","Current recreational drug user","Current smoker and/or vape user","Alcohol binge drinker"] },
  { key:"sexuality", title:"Sexuality", guide:"Have you ever had sex, if yes, are you sexually active now? Do you protect yourself from infection or becoming pregnant/getting someone pregnant? Were you forced to have sex?", flags:["Early coitarche or sexual activity","History of pregnancy/gotten someone pregnant","History of STDs","History of sexual assault or abuse","Sex and/or mouth-to-genital contact w/o condom","Having anal sex or a partner who does","Multiple sexual partner","High-risk sexual partner (injects drugs, among others)","Sex worker or job with high risk for STDs"] },
  { key:"suicide", title:"Suicide / Depression (Mental Health Assessment)", guide:"Are you stressed? Sad or depressed in any way? Feeling anxious? Have you ever thought of hurting yourself or ending your life? If YES, proceed to urgent referral for further assessment.", flags:["Current depression/isolation/disengagement","Current suicidal ideation","History of suicide attempt and/or major trauma","Family member who committed suicide","Unreasonable expectations from self/others","Intimate partner or gender-based violence","Maltreatment or neglect","Symptoms of depression","Symptoms of anxiety"] },
  { key:"safety", title:"Safety", guide:"Do you feel safe at home? At work? At school? In your neighborhood? Do you wear a seatbelt when riding a car? A helmet when riding a motorbike?", flags:["No consistent seat belt and protective gear usage","Easy access to weapons or carrying weapons","Victimization through family, intimate partner, gang","Victimization through school violence/bullying","Violence present at workplace, not feeling safe at workplace","Violence present at the neighborhood, not feeling safe in the neighborhood"] },
];

export default function HeadsssAssessmentFormPage() {
  const initial = { ...commonInitialValues };
  sections.forEach((sec) => { initial[`${sec.key}_notes`] = ""; initial[`${sec.key}_none`] = false; sec.flags.forEach((_,i)=>{ initial[`${sec.key}_flag_${i}`]=false; }); });
  const { values, setField, reset, submitted, setSubmitted } = useFormState(initial);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="YAKAP / Forms" title="HEADSSS Assessment Form (Pediatrics)" description="Complete HEADSSS assessment. Ask questions without parent/guardian presence when appropriate, with assent/consent and confidentiality." actions={<Badge tone="amber">Frontend prototype</Badge>} />
      {submitted && <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Form saved as a frontend draft only. No data was transmitted.</div>}
      <form onSubmit={onSubmit} className="space-y-5">
        <FacilityBlock values={values} onChange={setField} />
        <PatientBlock values={values} onChange={setField} />
        <MinorGuardianBlock values={values} onChange={setField} />

        {sections.map((sec) => (
          <FormSection key={sec.key} title={sec.title} description={sec.guide}>
            <Field label="Answers / notes" className="md:col-span-2 xl:col-span-3">
              <Textarea rows={3} value={values[`${sec.key}_notes`] || ""} onChange={(e)=>setField(`${sec.key}_notes`, e.target.value)} />
            </Field>
            <div className="md:col-span-2 xl:col-span-3">
              <p className="mb-2 text-sm font-medium text-slate-700">Red flags (tick if present)</p>
              <div className="grid gap-2 md:grid-cols-2">
                <label className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[`${sec.key}_none`]} onChange={(e)=>setField(`${sec.key}_none`, e.target.checked)} />None</label>
                {sec.flags.map((flag, i) => (
                  <label key={i} className="flex items-start gap-2 text-sm text-slate-700"><input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600" checked={!!values[`${sec.key}_flag_${i}`]} onChange={(e)=>setField(`${sec.key}_flag_${i}`, e.target.checked)} /><span>{flag}</span></label>
                ))}
              </div>
            </div>
          </FormSection>
        ))}

        <SignatoryBlock values={values} onChange={setField} />
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Button type="button" variant="secondary" onClick={reset}><RotateCcw size={16} />Clear form</Button>
          <Button type="submit"><ClipboardList size={16} />Save draft</Button>
        </div>
      </form>
    </div>
  );
}
