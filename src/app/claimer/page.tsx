import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { OverviewCards } from '@/components/dashboard/claimer/OverviewCards';
import { CommitsTable } from '@/components/dashboard/claimer/CommitsTable';
import { RecentActivity } from '@/components/dashboard/owner/RecentActivity';

export default function ClaimerDashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-semibold font-headline md:text-3xl">
          My Contributions
        </h1>
        <OverviewCards />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CommitsTable />
          </div>
          <div className="lg:col-span-1">
            <RecentActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
