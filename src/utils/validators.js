import { isValidMmDdYyyy, daysBetweenInclusive, mmDdYyyyToIso } from "./dateUtils";

export function normalizePin(value) {
  return String(value || "").replace(/\D/g, "").slice(0, 12);
}

export function isValidPin(pin) {
  return /^\d{12}$/.test(pin);
}

export function isValidYear(year) {
  return year === "" || /^\d{4}$/.test(year);
}

export function validateValidatorForm(form) {
  const errors = {};
  const pin = normalizePin(form.patientPin);
  const effYear = String(form.effYear || "").trim();
  const firstName = String(form.firstName || "").trim();
  const lastName = String(form.lastName || "").trim();
  const middleName = String(form.middleName || "").trim();
  const dob = String(form.patientDob || "").trim(); // MM/DD/YYYY

  if (!form.consent) errors.consent = "Patient consent is required before submitting this request.";
  if (!isValidYear(effYear)) errors.effYear = "Effectivity year must be a four-digit year or left blank for the current year.";

  if (pin) {
    if (!isValidPin(pin)) errors.patientPin = "PhilHealth PIN must contain exactly 12 digits.";
  } else {
    if (!firstName) errors.firstName = "First name is required when PIN is not provided.";
    if (!lastName) errors.lastName = "Last name is required when PIN is not provided.";
    if (!dob) errors.patientDob = "Date of birth is required when PIN is not provided.";
    else if (!isValidMmDdYyyy(dob)) errors.patientDob = "Date of birth must use MM/DD/YYYY format.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized: { patientPin: pin, effYear, firstName, lastName, middleName, patientDob: dob, consent: !!form.consent },
  };
}

export function validateIndividualMasterlistForm(form) {
  const errors = {};
  const pin = normalizePin(form.patientPin);
  const effYear = String(form.effYear || "").trim();
  if (!isValidPin(pin)) errors.patientPin = "PhilHealth PIN must contain exactly 12 digits.";
  if (!isValidYear(effYear)) errors.effYear = "Effectivity year must be a four-digit year or left blank for the current year.";
  if (!form.consent) errors.consent = "Patient consent is required before submitting this request.";
  return { valid: Object.keys(errors).length === 0, errors, normalized: { patientPin: pin, effYear, consent: !!form.consent } };
}

export function validateBatchMasterlistForm(form) {
  const errors = {};
  const startDate = String(form.startDate || "").trim(); // ISO from input
  const endDate = String(form.endDate || "").trim();
  if (!startDate) errors.startDate = "Start date is required.";
  if (!endDate) errors.endDate = "End date is required.";
  if (startDate && endDate) {
    const days = daysBetweenInclusive(startDate, endDate);
    if (days < 1) errors.endDate = "End date cannot be earlier than start date.";
    else if (days > 7) errors.endDate = "Date range must be between 1 and 7 days, inclusive.";
  }
  if (!form.consent) errors.consent = "Patient consent is required before submitting this request.";
  return { valid: Object.keys(errors).length === 0, errors, normalized: { startDate, endDate, consent: !!form.consent } };
}
