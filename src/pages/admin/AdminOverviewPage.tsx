import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import {
  AdminAlert,
  AdminEmptyState,
  AdminLoadingState,
} from '@/components/admin/AdminFeedback';
import { Badge, Card } from '@/components/ui';
import {
  fetchAdminAnalytics,
  type AdminAnalyticsSummary,
} from '@/features/cms/cmsService';

export function AdminOverviewPage() {
  const [data, setData] = useState<AdminAnalyticsSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchAdminAnalytics()
      .then((res) => {
        if (active) setData(res);
      })
      .catch((err: Error) => {
        if (active) setErrorMsg(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const kpiCards = data
    ? [
        {
          label: 'Projects (Verified / Total)',
          value: `${data.projectsVerified} / ${data.projectsTotal}`,
          to: '/admin/projects',
        },
        {
          label: 'Published Services',
          value: String(data.servicesPublished),
          to: '/admin/services',
        },
        {
          label: 'Verified Testimonials',
          value: String(data.testimonialsVerified),
          to: '/admin/testimonials',
        },
        {
          label: 'Published Insights',
          value: String(data.insightsPublished),
          to: '/admin/insights',
        },
        {
          label: 'Open Enquiries / Total',
          value: `${data.inquiriesOpen} / ${data.inquiriesTotal}`,
          to: '/admin/inquiries',
        },
        {
          label: 'Open Applications / Total',
          value: `${data.applicationsOpen} / ${data.applicationsTotal}`,
          to: '/admin/careers',
        },
      ]
    : [];

  return (
    <AdminLayout
      title="CMS Overview & Live Analytics"
      subtitle="Real-time PostgreSQL record counts and recent submissions. Zero synthetic analytics."
    >
      {loading ? (
        <AdminLoadingState label="Querying live PostgreSQL analytics..." />
      ) : errorMsg ? (
        <AdminAlert kind="error" message={errorMsg} />
      ) : data ? (
        <div className="flex flex-col gap-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kpiCards.map((card) => (
              <Link key={card.label} to={card.to} className="group block">
                <Card surface="canvas" interactive padding="md">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-charcoal group-hover:text-slate">
                    {card.value}
                  </p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card surface="canvas" padding="lg">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-charcoal">Recent Client Enquiries</h2>
                <Link to="/admin/inquiries" className="font-mono text-xs text-slate hover:underline">
                  View All
                </Link>
              </div>
              {data.recentInquiries.length === 0 ? (
                <div className="mt-4">
                  <AdminEmptyState
                    title="No enquiries submitted yet"
                    description="Client briefs submitted through /contact will appear here."
                  />
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-hairline">
                  {data.recentInquiries.map((inq) => (
                    <li key={inq.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-charcoal">
                          {inq.full_name}
                        </p>
                        <p className="truncate text-xs text-muted">{inq.project_scope}</p>
                      </div>
                      <Badge variant={inq.status === 'new' ? 'slate' : 'neutral'}>
                        {inq.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card surface="canvas" padding="lg">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-charcoal">
                  Recent Career Applications
                </h2>
                <Link to="/admin/careers" className="font-mono text-xs text-slate hover:underline">
                  View All
                </Link>
              </div>
              {data.recentApplications.length === 0 ? (
                <div className="mt-4">
                  <AdminEmptyState
                    title="No career applications yet"
                    description="Applications submitted on /careers will appear here."
                  />
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-hairline">
                  {data.recentApplications.map((app) => (
                    <li key={app.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-charcoal">
                          {app.applicant_name}
                        </p>
                        <p className="truncate text-xs text-muted">{app.role_title}</p>
                      </div>
                      <Badge variant={app.status === 'new' ? 'slate' : 'neutral'}>
                        {app.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </div>
      ) : null}
    </AdminLayout>
  );
}
