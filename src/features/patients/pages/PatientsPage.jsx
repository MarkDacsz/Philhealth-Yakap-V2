import PageHeader from "../../../components/common/PageHeader";

export default function PatientsPage() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="PhilHealth-YAKAP"
        title="Patients"
        description="Patient records will be managed here in a future frontend module."
      />
      <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
        This section is not implemented yet.
      </div>
    </div>
  );
}
