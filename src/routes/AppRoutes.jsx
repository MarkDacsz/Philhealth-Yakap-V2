import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import LoginPage from "../features/auth/pages/LoginPage";
import Dashboard from "../features/dashboard/pages/Dashboard";
import PatientsPage from "../features/patients/pages/PatientsPage";
import FormsPage from "../features/forms/pages/FormsPage";
import ConsultationPage from "../features/consultation/pages/ConsultationPage";
import ClaimsPage from "../features/claims/pages/ClaimsPage";
import ReportsPage from "../features/reports/pages/ReportsPage";
import GeneralConsultationAnnexPage from "../features/forms/pages/GeneralConsultationAnnexPage";
import LaboratoryRequestFormPage from "../features/forms/pages/LaboratoryRequestFormPage";
import LaboratoryResultsFormPage from "../features/forms/pages/LaboratoryResultsFormPage";
import BloodMonitoringFormPage from "../features/forms/pages/BloodMonitoringFormPage";
import PrescriptionFormPage from "../features/forms/pages/PrescriptionFormPage";
import ReferralRequestFormPage from "../features/forms/pages/ReferralRequestFormPage";
import SpecificReferralFormsPage from "../features/forms/pages/SpecificReferralFormsPage";
import PediatricChildrenFormPage from "../features/forms/pages/PediatricChildrenFormPage";
import PediatricAdolescentFormPage from "../features/forms/pages/PediatricAdolescentFormPage";
import ObGynFormPage from "../features/forms/pages/ObGynFormPage";
import HeadsssAssessmentFormPage from "../features/forms/pages/HeadsssAssessmentFormPage";
import FpeFormPage from "../features/forms/pages/FpeFormPage";
import AvailmentSlipFormPage from "../features/forms/pages/AvailmentSlipFormPage";
import PrimaryCareValidatorPage from "../features/validator/pages/PrimaryCareValidatorPage";
import SelectionMasterlistPage from "../features/masterlist/pages/SelectionMasterlistPage";
import NurseDashboardPage from "../features/nurse/pages/NurseDashboardPage";
import NursePatientsPage from "../features/nurse/pages/NursePatientsPage";
import VitalSignsPage from "../features/nurse/pages/VitalSignsPage";
import DoctorDashboardPage from "../features/doctor/pages/DoctorDashboardPage";
import DoctorQueuePage from "../features/doctor/pages/DoctorQueuePage";
import DoctorRecordsPage from "../features/doctor/pages/DoctorRecordsPage";
import { useAuth } from "../hooks/useAuth";
import { ROLE_HOME } from "../config/navigation";

function HomeRedirect() {
  const { user, isAuthenticated, loading } = useAuth();
  if (loading) return <div className="p-6 text-sm text-slate-500">Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_HOME[user?.role] || "/admin/dashboard"} replace />;
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomeRedirect />} />

            {/* Admin / shared */}
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<PatientsPage />} />
            <Route path="/registration" element={<FormsPage />} />
            <Route path="/forms" element={<FormsPage />} />
            <Route path="/consultation" element={<ConsultationPage />} />
            <Route path="/claims" element={<ClaimsPage />} />
            <Route path="/reports" element={<ReportsPage />} />

            {/* Priority services */}
            <Route path="/validator" element={<PrimaryCareValidatorPage />} />
            <Route path="/masterlist" element={<SelectionMasterlistPage />} />
            <Route path="/masterlist/individual" element={<SelectionMasterlistPage />} />
            <Route path="/masterlist/batch" element={<SelectionMasterlistPage />} />

            {/* Nurse */}
            <Route path="/nurse/dashboard" element={<NurseDashboardPage />} />
            <Route path="/nurse/patients" element={<NursePatientsPage />} />
            <Route path="/nurse/vital-signs" element={<VitalSignsPage />} />
            <Route path="/nurse/fpe" element={<FpeFormPage />} />

            {/* Doctor */}
            <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
            <Route path="/doctor/queue" element={<DoctorQueuePage />} />
            <Route path="/doctor/records" element={<DoctorRecordsPage />} />

            {/* Existing form routes */}
            <Route path="/forms/general-consultation-annex" element={<GeneralConsultationAnnexPage />} />
            <Route path="/forms/laboratory-request" element={<LaboratoryRequestFormPage />} />
            <Route path="/forms/laboratory-results" element={<LaboratoryResultsFormPage />} />
            <Route path="/forms/blood-monitoring" element={<BloodMonitoringFormPage />} />
            <Route path="/forms/prescription" element={<PrescriptionFormPage />} />
            <Route path="/forms/referral-request" element={<ReferralRequestFormPage />} />
            <Route path="/forms/specific-referrals" element={<SpecificReferralFormsPage />} />
            <Route path="/forms/pediatric-children" element={<PediatricChildrenFormPage />} />
            <Route path="/forms/pediatric-adolescent" element={<PediatricAdolescentFormPage />} />
            <Route path="/forms/ob-gyn" element={<ObGynFormPage />} />
            <Route path="/forms/headsss" element={<HeadsssAssessmentFormPage />} />
            <Route path="/forms/fpe" element={<FpeFormPage />} />
            <Route path="/forms/availment-slip" element={<AvailmentSlipFormPage />} />

            <Route path="*" element={<HomeRedirect />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
