import Field from "../../../components/ui/Field";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import FormSection from "../../../components/ui/FormSection";

export function FacilityBlock({ values, onChange }) {
  const v = (name) => values[name] ?? "";
  return (
    <FormSection title="Facility and consultation details" description="Common consultation details required by the form.">
      <Field label="Name of Primary Care Facility" required className="md:col-span-2">
        <Input value={v("facilityName")} onChange={(e) => onChange("facilityName", e.target.value)} />
      </Field>
      <Field label="Method of Service Delivery" required>
        <Select value={v("serviceDelivery")} onChange={(e) => onChange("serviceDelivery", e.target.value)}>
          <option value="">Select service delivery</option>
          <option value="Facility-Based">Facility-Based — Face to face Consultation</option>
          <option value="Out-of-facility">Out-of-facility — Mobile Health Units, etc.</option>
          <option value="Settings-Based">Settings-Based — Workplace, Learning Institution, etc.</option>
        </Select>
      </Field>
      <Field label="PhilHealth Check Utility (PCU) Transaction Code">
        <Input value={v("pcuTransactionCode")} onChange={(e) => onChange("pcuTransactionCode", e.target.value)} />
      </Field>
      <Field label="Co-Payment" required>
        <Select value={v("copaymentType")} onChange={(e) => onChange("copaymentType", e.target.value)}>
          <option value="">Select co-payment option</option>
          <option value="with-copayment">Co-payment (max. 900 PHP per year for private facilities)</option>
          <option value="no-copayment">No co-payment (for government health institutions)</option>
        </Select>
      </Field>
      {values.copaymentType === "with-copayment" && (
        <>
          <Field label="Date of Payment">
            <Input type="date" value={v("paymentDate")} onChange={(e) => onChange("paymentDate", e.target.value)} />
          </Field>
          <Field label="Payment (PHP)">
            <Input type="number" min="0" step="0.01" value={v("paymentAmount")} onChange={(e) => onChange("paymentAmount", e.target.value)} />
          </Field>
          <Field label="Balance (PHP)">
            <Input type="number" min="0" step="0.01" value={v("paymentBalance")} onChange={(e) => onChange("paymentBalance", e.target.value)} />
          </Field>
        </>
      )}
      <Field label="Consultation Date" required>
        <Input type="date" value={v("consultationDate")} onChange={(e) => onChange("consultationDate", e.target.value)} />
      </Field>
      <Field label="Consultation Time" required>
        <Input type="time" value={v("consultationTime")} onChange={(e) => onChange("consultationTime", e.target.value)} />
      </Field>
      <Field label="Date of Registration to Primary Care Provider" required>
        <Input type="date" value={v("registrationDate")} onChange={(e) => onChange("registrationDate", e.target.value)} />
      </Field>
    </FormSection>
  );
}

export function PatientBlock({ values, onChange }) {
  const v = (name) => values[name] ?? "";
  return (
    <FormSection title="Patient information" description="Enter patient details as required by the form.">
      <Field label="Transaction Number" required>
        <Input value={v("transactionNumber")} onChange={(e) => onChange("transactionNumber", e.target.value)} />
      </Field>
      <Field label="Patient Type (member or dependent)" required>
        <Select value={v("patientType")} onChange={(e) => onChange("patientType", e.target.value)}>
          <option value="">Select patient type</option>
          <option value="Member">Member</option>
          <option value="Dependent">Dependent</option>
        </Select>
      </Field>
      <Field label="PhilHealth ID No.">
        <Input value={v("philhealthId")} onChange={(e) => onChange("philhealthId", e.target.value)} />
      </Field>
      <Field label="Surname" required>
        <Input value={v("surname")} onChange={(e) => onChange("surname", e.target.value)} />
      </Field>
      <Field label="First Name" required>
        <Input value={v("firstName")} onChange={(e) => onChange("firstName", e.target.value)} />
      </Field>
      <Field label="Middle Name">
        <Input value={v("middleName")} onChange={(e) => onChange("middleName", e.target.value)} />
      </Field>
      <Field label="Suffix">
        <Input value={v("suffix")} onChange={(e) => onChange("suffix", e.target.value)} placeholder="Jr., Sr., III, etc." />
      </Field>
      <Field label="Age" required>
        <Input type="number" min="0" value={v("age")} onChange={(e) => onChange("age", e.target.value)} />
      </Field>
      <Field label="Birthday" required>
        <Input type="date" value={v("birthday")} onChange={(e) => onChange("birthday", e.target.value)} />
      </Field>
      <Field label="Sex" required>
        <Select value={v("sex")} onChange={(e) => onChange("sex", e.target.value)}>
          <option value="">Select sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </Select>
      </Field>
      <Field label="Gender">
        <Input value={v("gender")} onChange={(e) => onChange("gender", e.target.value)} />
      </Field>
      <Field label="Permanent Address" required className="md:col-span-2">
        <Textarea rows="2" value={v("permanentAddress")} onChange={(e) => onChange("permanentAddress", e.target.value)} />
      </Field>
      <Field label="Religion">
        <Input value={v("religion")} onChange={(e) => onChange("religion", e.target.value)} />
      </Field>
      <Field label="Civil Status">
        <Select value={v("civilStatus")} onChange={(e) => onChange("civilStatus", e.target.value)}>
          <option value="">Select civil status</option>
          {["Single", "Married", "Widowed", "Separated", "Annulled"].map((s) => <option key={s} value={s}>{s}</option>)}
        </Select>
      </Field>
      <Field label="Contact # (parent/guardian for minors)" required>
        <Input type="tel" value={v("contactNumber")} onChange={(e) => onChange("contactNumber", e.target.value)} />
      </Field>
      <Field label="Alt. Contact #">
        <Input type="tel" value={v("alternateContact")} onChange={(e) => onChange("alternateContact", e.target.value)} />
      </Field>
      <Field label="Current Address" required className="md:col-span-2">
        <Textarea rows="2" value={v("currentAddress")} onChange={(e) => onChange("currentAddress", e.target.value)} />
      </Field>
      <Field label="Occupation, if applicable">
        <Input value={v("occupation")} onChange={(e) => onChange("occupation", e.target.value)} />
      </Field>
      <Field label="Email Address (parent/guardian for minors)">
        <Input type="email" value={v("email")} onChange={(e) => onChange("email", e.target.value)} />
      </Field>
      <Field label="PWD ID #, if applicable">
        <Input value={v("pwdId")} onChange={(e) => onChange("pwdId", e.target.value)} />
      </Field>
    </FormSection>
  );
}

export function MinorGuardianBlock({ values, onChange }) {
  const age = Number(values.age);
  if (!(values.age !== "" && age < 18)) return null;
  const v = (name) => values[name] ?? "";
  return (
    <FormSection title="Parent / guardian information" description="Required when the patient is a minor.">
      <Field label="Parent/Guardian Name (Surname, First, Middle, Suffix)" required className="md:col-span-2">
        <Input value={v("guardianName")} onChange={(e) => onChange("guardianName", e.target.value)} />
      </Field>
      <Field label="Age" required>
        <Input type="number" min="0" value={v("guardianAge")} onChange={(e) => onChange("guardianAge", e.target.value)} />
      </Field>
      <Field label="Sex" required>
        <Select value={v("guardianSex")} onChange={(e) => onChange("guardianSex", e.target.value)}>
          <option value="">Select sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </Select>
      </Field>
      <Field label="Birthday">
        <Input type="date" value={v("guardianBirthday")} onChange={(e) => onChange("guardianBirthday", e.target.value)} />
      </Field>
      <Field label="Contact #">
        <Input type="tel" value={v("guardianContact")} onChange={(e) => onChange("guardianContact", e.target.value)} />
      </Field>
      <Field label="Relationship to the patient">
        <Input value={v("guardianRelationship")} onChange={(e) => onChange("guardianRelationship", e.target.value)} />
      </Field>
      <Field label="PhilHealth ID No. of Parent/Guardian">
        <Input value={v("guardianPhilhealthId")} onChange={(e) => onChange("guardianPhilhealthId", e.target.value)} />
      </Field>
    </FormSection>
  );
}

export function SignatoryBlock({ values, onChange, title = "Printed name and signature" }) {
  const v = (name) => values[name] ?? "";
  return (
    <FormSection title={title} description="Signatory details shown at the bottom of the source form.">
      <Field label="Printed Name and Signature">
        <Input value={v("signatoryName")} onChange={(e) => onChange("signatoryName", e.target.value)} />
      </Field>
      <Field label="Designation">
        <Input value={v("designation")} onChange={(e) => onChange("designation", e.target.value)} />
      </Field>
      <Field label="License No.">
        <Input value={v("licenseNumber")} onChange={(e) => onChange("licenseNumber", e.target.value)} />
      </Field>
      <Field label="PhilHealth Accreditation Number">
        <Input value={v("accreditationNumber")} onChange={(e) => onChange("accreditationNumber", e.target.value)} />
      </Field>
    </FormSection>
  );
}

export const commonInitialValues = {
  facilityName: "",
  serviceDelivery: "",
  pcuTransactionCode: "",
  copaymentType: "",
  paymentDate: "",
  paymentAmount: "",
  paymentBalance: "",
  consultationDate: "",
  consultationTime: "",
  registrationDate: "",
  transactionNumber: "",
  patientType: "",
  philhealthId: "",
  surname: "",
  firstName: "",
  middleName: "",
  suffix: "",
  age: "",
  birthday: "",
  sex: "",
  gender: "",
  permanentAddress: "",
  religion: "",
  civilStatus: "",
  contactNumber: "",
  alternateContact: "",
  currentAddress: "",
  occupation: "",
  email: "",
  pwdId: "",
  guardianName: "",
  guardianAge: "",
  guardianSex: "",
  guardianBirthday: "",
  guardianContact: "",
  guardianRelationship: "",
  guardianPhilhealthId: "",
  signatoryName: "",
  designation: "",
  licenseNumber: "",
  accreditationNumber: "",
};
