import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProtectedAdminRoute } from '@/features/auth/ProtectedAdminRoute';
import { SiteLayout } from './layout/SiteLayout';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((mod) => ({ default: mod.HomePage })),
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((mod) => ({ default: mod.AboutPage })),
);
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })),
);
const ServiceDetailPage = lazy(() =>
  import('@/pages/ServiceDetailPage').then((mod) => ({ default: mod.ServiceDetailPage })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((mod) => ({ default: mod.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((mod) => ({ default: mod.ProjectDetailPage })),
);
const ExpertisePage = lazy(() =>
  import('@/pages/ExpertisePage').then((mod) => ({ default: mod.ExpertisePage })),
);
const ProcessPage = lazy(() =>
  import('@/pages/ProcessPage').then((mod) => ({ default: mod.ProcessPage })),
);
const QualitySafetyPage = lazy(() =>
  import('@/pages/QualitySafetyPage').then((mod) => ({ default: mod.QualitySafetyPage })),
);
const TeamPage = lazy(() =>
  import('@/pages/TeamPage').then((mod) => ({ default: mod.TeamPage })),
);
const CareersPage = lazy(() =>
  import('@/pages/CareersPage').then((mod) => ({ default: mod.CareersPage })),
);
const InsightsPage = lazy(() =>
  import('@/pages/InsightsPage').then((mod) => ({ default: mod.InsightsPage })),
);
const InsightDetailPage = lazy(() =>
  import('@/pages/InsightDetailPage').then((mod) => ({ default: mod.InsightDetailPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
);
const PrivacyPage = lazy(() =>
  import('@/pages/PrivacyPage').then((mod) => ({ default: mod.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/TermsPage').then((mod) => ({ default: mod.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
);

// Protected CMS Admin Pages
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((mod) => ({ default: mod.AdminLoginPage })),
);
const AdminOverviewPage = lazy(() =>
  import('@/pages/admin/AdminOverviewPage').then((mod) => ({ default: mod.AdminOverviewPage })),
);
const AdminProjectsPage = lazy(() =>
  import('@/pages/admin/AdminProjectsPage').then((mod) => ({ default: mod.AdminProjectsPage })),
);
const AdminServicesPage = lazy(() =>
  import('@/pages/admin/AdminServicesPage').then((mod) => ({ default: mod.AdminServicesPage })),
);
const AdminTestimonialsPage = lazy(() =>
  import('@/pages/admin/AdminTestimonialsPage').then((mod) => ({
    default: mod.AdminTestimonialsPage,
  })),
);
const AdminInsightsPage = lazy(() =>
  import('@/pages/admin/AdminInsightsPage').then((mod) => ({ default: mod.AdminInsightsPage })),
);
const AdminInquiriesPage = lazy(() =>
  import('@/pages/admin/AdminInquiriesPage').then((mod) => ({ default: mod.AdminInquiriesPage })),
);
const AdminCareersPage = lazy(() =>
  import('@/pages/admin/AdminCareersPage').then((mod) => ({ default: mod.AdminCareersPage })),
);
const AdminSettingsPage = lazy(() =>
  import('@/pages/admin/AdminSettingsPage').then((mod) => ({ default: mod.AdminSettingsPage })),
);

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-canvas px-6">
      <span className="font-mono text-xs tracking-[0.06em] text-muted">Loading view…</span>
    </div>
  );
}

/**
 * Complete public + protected CMS route registry.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        {/* Protected Admin Console Routes (Dedicated AdminLayout) */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminOverviewPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/projects"
          element={
            <ProtectedAdminRoute>
              <AdminProjectsPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/services"
          element={
            <ProtectedAdminRoute>
              <AdminServicesPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/testimonials"
          element={
            <ProtectedAdminRoute>
              <AdminTestimonialsPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/insights"
          element={
            <ProtectedAdminRoute>
              <AdminInsightsPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/inquiries"
          element={
            <ProtectedAdminRoute>
              <AdminInquiriesPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/careers"
          element={
            <ProtectedAdminRoute>
              <AdminCareersPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedAdminRoute>
              <AdminSettingsPage />
            </ProtectedAdminRoute>
          }
        />

        {/* Public Editorial Website Routes */}
        <Route
          path="*"
          element={
            <SiteLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/expertise" element={<ExpertisePage />} />
                <Route path="/process" element={<ProcessPage />} />
                <Route path="/quality-safety" element={<QualitySafetyPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:slug" element={<InsightDetailPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </SiteLayout>
          }
        />
      </Routes>
    </Suspense>
  );
}
