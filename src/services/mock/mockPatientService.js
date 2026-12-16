export const patients = [
  { id: "p1", pin: "123456789012", firstName: "MARIA", middleName: "SANTOS", lastName: "DELA CRUZ", ext: "", dob: "07/04/2009", sex: "F", barangay: "San Isidro", contact: "09171234567", status: "For Triage" },
  { id: "p2", pin: "123456789014", firstName: "JOSE", middleName: "LIM", lastName: "REYES", ext: "JR", dob: "11/02/1975", sex: "M", barangay: "Poblacion", contact: "09181234567", status: "For Consultation" },
  { id: "p3", pin: "222233334444", firstName: "ANA", middleName: "LIM", lastName: "REYES", ext: "", dob: "01/10/1990", sex: "F", barangay: "Mabini", contact: "09170001111", status: "Completed" },
  { id: "p4", pin: "333344445555", firstName: "PEDRO", middleName: "M", lastName: "GARCIA", ext: "", dob: "06/12/1988", sex: "M", barangay: "San Roque", contact: "09281234567", status: "For Triage" },
];

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function listPatients(query = "") {
  await delay();
  const q = String(query || "").trim().toLowerCase();
  if (!q) return patients;
  return patients.filter((p) => [p.pin, p.firstName, p.lastName, p.middleName, p.status].some((v) => String(v).toLowerCase().includes(q)));
}

export async function getPatientById(id) {
  await delay();
  return patients.find((p) => p.id === id) || null;
}
