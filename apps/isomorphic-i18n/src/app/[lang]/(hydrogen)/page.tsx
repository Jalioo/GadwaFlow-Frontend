import FileDashboard from "@/app/shared/file/dashboard";
import { metaObject } from "@/config/site.config";
import AnalyticsDashboard from '@/app/shared/analytics-dashboard';

export const dynamic = 'force-dynamic';

export const metadata = {
  ...metaObject(),
};

export default function FileDashboardPage({
  params: { lang },
}: {
  params: {
    lang: string;
  };
}) {
  return <AnalyticsDashboard lang={lang} />;
}
