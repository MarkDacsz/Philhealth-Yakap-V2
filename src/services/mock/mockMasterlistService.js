import { currentYear, isoToMmDdYyyy, mmDdYyyyToIso, isValidMmDdYyyy, daysBetweenInclusive } from "../../utils/dateUtils";

const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));
const reqId = () => (globalThis.crypto?.randomUUID?.() || `REQ-${Date.now()}`);

function envelope({ status = "success", code = 200, message, data, errors }) {
  const env = { status, code, message, timestamp: new Date().toISOString().slice(0, 19), request_id: reqId() };
  if (data !== undefined) env.data = data;
  if (errors !== undefined) env.errors = errors;
  return env;
}
function apiError({ code, issue, message, field }) {
  const err = new Error(message);
  err.api = envelope({ status: "error", code, message, errors: [{ field: field || "request", issue }] });
  return err;
}

const ASSIGNMENTS = [
  {
    patient_pin: "123456789012", patient_lname: "DELA CRUZ", patient_fname: "MARIA", patient_mname: "SANTOS", patient_extname: "",
    patient_dob: "07/04/2009", patient_sex: "F", patient_type: "DD",
    member_pin: "123456789013", member_lname: "DELA CRUZ", member_fname: "JUAN", member_mname: "SANTOS", member_extname: "", member_dob: "05/15/1980", member_sex: "M",
    patient_mobile_no: "09171234567", patient_landline_no: "", member_category: "IND", member_category_desc: "Indigent", package_type: "K",
    assignment_date: "10/20/2026", assignment_status: "1", eff_year: "2026",
  },
  {
    patient_pin: "123456789014", patient_lname: "REYES", patient_fname: "JOSE", patient_mname: "LIM", patient_extname: "JR",
    patient_dob: "11/02/1975", patient_sex: "M", patient_type: "MM",
    member_pin: "123456789014", member_lname: "REYES", member_fname: "JOSE", member_mname: "LIM", member_extname: "JR", member_dob: "11/02/1975", member_sex: "M",
    patient_mobile_no: "09181234567", patient_landline_no: "0281234567", member_category: "EMP", member_category_desc: "Employed", package_type: "K",
    assignment_date: "10/22/2026", assignment_status: "1", eff_year: "2026",
  },
  {
    patient_pin: "222233334444", patient_lname: "REYES", patient_fname: "ANA", patient_mname: "LIM", patient_extname: "",
    patient_dob: "01/10/1990", patient_sex: "F", patient_type: "MM",
    member_pin: "222233334444", member_lname: "REYES", member_fname: "ANA", member_mname: "LIM", member_extname: "", member_dob: "01/10/1990", member_sex: "F",
    patient_mobile_no: "09170001111", patient_landline_no: "", member_category: "IND", member_category_desc: "Indigent", package_type: "K",
    assignment_date: "10/18/2026", assignment_status: "2", eff_year: "2026",
  },
  {
    patient_pin: "333344445555", patient_lname: "GARCIA", patient_fname: "PEDRO", patient_mname: "M", patient_extname: "",
    patient_dob: "06/12/1988", patient_sex: "M", patient_type: "MM",
    member_pin: "333344445555", member_lname: "GARCIA", member_fname: "PEDRO", member_mname: "M", member_extname: "", member_dob: "06/12/1988", member_sex: "M",
    patient_mobile_no: "09281234567", patient_landline_no: "", member_category: "SC", member_category_desc: "Senior Citizen", package_type: "K",
    assignment_date: "10/23/2026", assignment_status: "3", eff_year: "2026",
  },
  {
    patient_pin: "444455556666", patient_lname: "SANTOS", patient_fname: "LIZA", patient_mname: "R", patient_extname: "",
    patient_dob: "03/25/1995", patient_sex: "F", patient_type: "DD",
    member_pin: "555566667777", member_lname: "SANTOS", member_fname: "MARK", member_mname: "R", member_extname: "", member_dob: "02/14/1992", member_sex: "M",
    patient_mobile_no: "09351234567", patient_landline_no: "", member_category: "OFW", member_category_desc: "OFW", package_type: "K",
    assignment_date: "10/17/2026", assignment_status: "1", eff_year: "2026",
  },
];

function nextTransmittal() {
  return `TRN-${Date.now().toString().slice(-8)}`;
}

export async function getIndividualMasterlist(payload) {
  await delay(700);
  if (!payload?.consent) throw apiError({ code: 403, issue: "consent_required", message: "Patient consent is required before this request can be processed.", field: "consent" });
  const pin = String(payload.patient_pin || "").trim();
  const effYear = String(payload.eff_year || "").trim() || currentYear();
  if (!/^\d{12}$/.test(pin)) throw apiError({ code: 400, issue: "validation_error", message: "PhilHealth PIN must contain exactly 12 digits.", field: "patient_pin" });
  if (!/^\d{4}$/.test(effYear)) throw apiError({ code: 400, issue: "validation_error", message: "Effectivity year must be a four-digit year.", field: "eff_year" });

  const matches = ASSIGNMENTS.filter((a) => a.patient_pin === pin && a.eff_year === effYear);
  if (matches.length === 0) throw apiError({ code: 404, issue: "assignment_not_found", message: "The beneficiary has no assignment to your facility for the selected effectivity year.", field: "patient_pin" });

  return envelope({
    status: "success", code: 200, message: "Masterlist retrieved",
    data: { accre_no: "H12345678", transmittal_no: nextTransmittal(), eff_year: effYear, total_records: matches.length, assignments: matches },
  });
}

export async function getBatchMasterlist(payload) {
  await delay(800);
  if (!payload?.consent) throw apiError({ code: 403, issue: "consent_required", message: "Patient consent is required before this request can be processed.", field: "consent" });
  const startDate = String(payload.start_date || "").trim(); // MM/DD/YYYY
  const endDate = String(payload.end_date || "").trim();
  if (!isValidMmDdYyyy(startDate)) throw apiError({ code: 400, issue: "validation_error", message: "Start date is missing or not in MM/DD/YYYY format.", field: "start_date" });
  if (!isValidMmDdYyyy(endDate)) throw apiError({ code: 400, issue: "validation_error", message: "End date is missing or not in MM/DD/YYYY format.", field: "end_date" });
  const startIso = mmDdYyyyToIso(startDate);
  const endIso = mmDdYyyyToIso(endDate);
  const days = daysBetweenInclusive(startIso, endIso);
  if (days < 1) throw apiError({ code: 400, issue: "validation_error", message: "End date must not be before start date.", field: "end_date" });
  if (days > 7) throw apiError({ code: 400, issue: "validation_error", message: "Date range must cover at most 7 days counting both dates.", field: "end_date" });

  const matches = ASSIGNMENTS.filter((a) => {
    const iso = mmDdYyyyToIso(a.assignment_date);
    return iso >= startIso && iso <= endIso;
  });

  return envelope({
    status: "success", code: 200, message: "Masterlist retrieved",
    data: { accre_no: "H12345678", transmittal_no: nextTransmittal(), start_date: startDate, end_date: endDate, total_records: matches.length, assignments: matches },
  });
}

export function getMockAssignments() {
  return ASSIGNMENTS;
}
