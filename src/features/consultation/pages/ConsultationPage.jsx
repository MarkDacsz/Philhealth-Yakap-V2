import { Navigate } from "react-router-dom";
import PageHeader from "../../../components/common/PageHeader";

export default function ConsultationPage() {
    return (
      <div className="space-y-4">
        <PageHeader
          eyebrow="PhilHealth-YAKAP"
          title="Consultation"
          description="Manage consultation requests and patient interactions."
        />
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
          This section is not implemented yet.
        </div>
      </div>
    );
}
