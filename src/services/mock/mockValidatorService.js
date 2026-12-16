import { currentYear } from "../../utils/dateUtils";

const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));
const reqId = () => (globalThis.crypto?.randomUUID?.() || `REQ-${Date.now()}`);

function baseEnvelope({ status = "success", code = 200, message, data, errors }) {
  const env = {
    status,
    code,
    message,
    timestamp: new Date().toISOString().slice(0, 19),
    request_id: reqId(),
  };
  if (data !== undefined) env.data = data;
  if (errors !== undefined) env.errors = errors;
  return env;
}

function apiError({ code, issue, message, field }) {
  const err = new Error(message);
  err.api = baseEnvelope({ status: "error", code, message, errors: [{ field: field || "request", issue }] });
  return err;
}

// Mock beneficiaries keyed by PIN. Identity fields are present only when selection.status is ASSIGNED.
const RECORDS = {
  "123456789012": {
    patient_pin: "123456789012",
    patient_lname: "DELA CRUZ",
    patient_fname: "MARIA",
    patient_mname: "SANTOS",
    patient_extname: "",
    patient_dob: "07/04/2009",
    assigned: true,
    pcu: { status: "VERIFIED", latest_date: "03/01/2026", transaction_no: "PCU-LOG-TRANS-NO" },
    selection: { status: "ASSIGNED", transaction_no: "KH123456782026030200001", date: "03/02/2026" },
    fpe: { status: "Y", date: "03/05/2026", transaction_no: "PH123456782026030500001", upload_transaction_no: "UH123456782026030500001" },
    empanelment: { status: "Y", date: "03/06/2026", transaction_no: "MCA3C06287" },
    consultation: { status: "Y", date: "10/23/2026", transaction_no: "SH123456782026102300001", upload_transaction_no: "UH123456782026102300001" },
  },
  "109876543210": {
    patient_pin: "109876543210",
    assigned: false,
    pcu: { status: "FAILED", latest_date: "02/15/2026", transaction_no: "PCU-LOG-FAILED-001" },
    selection: { status: "TRANSFERRED", transaction_no: "KH123456782026021500002", date: "02/15/2026" },
    fpe: { status: "N" },
    empanelment: { status: "N" },
    consultation: { status: "N" },
    message: "Beneficiary is not assigned to your facility for the selected effectivity year.",
  },
  "111122223333": {
    patient_pin: "111122223333",
    assigned: false,
    pcu: { status: "UNVERIFIED" },
    selection: { status: "NOT_ASSIGNED" },
    fpe: { status: "N" },
    empanelment: { status: "N" },
    consultation: { status: "N" },
    message: "Beneficiary has no YAKAP selection record for the selected effectivity year.",
  },
  "999900001111": { deceased: true, patient_pin: "999900001111" },
};

const NAME_RECORDS = [
  { first_name: "MARIA", last_name: "DELA CRUZ", middle_name: "SANTOS", patient_dob: "07/04/2009", pin: "123456789012" },
  { first_name: "JOSE", last_name: "REYES", middle_name: "", patient_dob: "11/02/1975", pin: "123456789014" },
  { first_name: "ANA", last_name: "REYES", middle_name: "LIM", patient_dob: "01/10/1990", pin: "222233334444" },
  { first_name: "ANA", last_name: "REYES", middle_name: "CRUZ", patient_dob: "01/10/1990", pin: "555566667777" },
];

function buildResponse(record, effYear) {
  const data = {
    patient_pin: record.patient_pin,
    accre_no: "H12345678",
    eff_year: effYear || currentYear(),
    pcu: { ...record.pcu },
    selection: { ...record.selection },
    fpe: { ...record.fpe },
    empanelment: { ...record.empanelment },
    consultation: { ...record.consultation },
  };
  // Identity fields only when ASSIGNED at facility (PDF rule)
  if (record.assigned && record.selection?.status === "ASSIGNED") {
    data.patient_lname = record.patient_lname;
    data.patient_fname = record.patient_fname;
    data.patient_mname = record.patient_mname || "";
    data.patient_extname = record.patient_extname || "";
    data.patient_dob = record.patient_dob;
  } else if (record.message) {
    data.message = record.message;
  }
  return baseEnvelope({ status: "success", code: 200, message: "Validation completed successfully", data });
}

export async function validateBeneficiary(payload) {
  await delay(800);

  if (!payload?.consent) throw apiError({ code: 403, issue: "consent_required", message: "Patient consent is required before this request can be processed.", field: "consent" });

  const pin = String(payload.patient_pin || "").trim();
  const effYear = String(payload.eff_year || "").trim() || currentYear();
  const first = String(payload.first_name || "").trim();
  const last = String(payload.last_name || "").trim();
  const middle = String(payload.middle_name || "").trim();
  const dob = String(payload.patient_dob || "").trim();

  const hasPin = pin.length > 0;
  const hasNameLookup = !!(first && last && dob);
  if (!hasPin && !hasNameLookup) {
    throw apiError({ code: 400, issue: "validation_error", message: "Provide a 12-digit PIN, or first name, last name, and date of birth for name-based lookup.", field: "patient_pin" });
  }
  if (hasPin && !/^\d{12}$/.test(pin)) {
    throw apiError({ code: 400, issue: "validation_error", message: "PhilHealth PIN must contain exactly 12 digits.", field: "patient_pin" });
  }
  if (!/^\d{4}$/.test(effYear)) {
    throw apiError({ code: 400, issue: "validation_error", message: "Effectivity year must be a four-digit year.", field: "eff_year" });
  }

  // Simulated specific error demo cases
  if (pin === "000000000000") throw apiError({ code: 500, issue: "internal_error", message: "An internal system error occurred. Please contact PhilHealth support and provide the request ID.", field: "request" });

  let record = null;
  if (hasPin) {
    record = RECORDS[pin];
    if (record?.deceased) throw apiError({ code: 422, issue: "beneficiary_deceased", message: "The beneficiary is recorded as deceased. Do not retry this request.", field: "patient_pin" });
    if (!record) throw apiError({ code: 404, issue: "beneficiary_not_found", message: "No beneficiary matches the supplied PhilHealth PIN.", field: "patient_pin" });
  } else {
    const dobNorm = dob;
    const matches = NAME_RECORDS.filter((r) => r.first_name === first.toUpperCase() && r.last_name === last.toUpperCase() && r.patient_dob === dobNorm && (!middle || r.middle_name === middle.toUpperCase()));
    if (matches.length === 0) throw apiError({ code: 404, issue: "beneficiary_not_found", message: "No beneficiary matches the supplied name and date of birth.", field: "first_name" });
    if (matches.length > 1) throw apiError({ code: 422, issue: "multiple_matches", message: "The name and birth date match more than one beneficiary. Provide the PhilHealth PIN or middle name.", field: "middle_name" });
    record = RECORDS[matches[0].pin] || {
      patient_pin: matches[0].pin, assigned: false,
      pcu: { status: "UNVERIFIED" }, selection: { status: "NOT_ASSIGNED" }, fpe: { status: "N" }, empanelment: { status: "N" }, consultation: { status: "N" },
      message: "Beneficiary has no YAKAP selection record for the selected effectivity year.",
    };
  }

  return buildResponse(record, effYear);
}

export const validatorErrorCatalog = [
  { code: 400, issue: "validation_error", description: "Missing required fields or malformed input." },
  { code: 400, issue: "decryption_failed / hash_mismatch", description: "Encrypted request cannot be read (backend integration concern)." },
  { code: 401, issue: "unauthorized", description: "Bearer token missing, invalid, or expired." },
  { code: 403, issue: "consent_required", description: "Consent is missing or not true." },
  { code: 404, issue: "beneficiary_not_found", description: "No beneficiary matches the supplied identifier." },
  { code: 422, issue: "beneficiary_deceased", description: "Beneficiary is recorded as deceased." },
  { code: 422, issue: "multiple_matches", description: "Name/DOB match more than one beneficiary." },
  { code: 500, issue: "internal_error", description: "Unexpected server error; contact support with request_id." },
];
