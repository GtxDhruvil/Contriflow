import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { OverviewCards } from '@/components/dashboard/owner/OverviewCards';
import { LinkedRepositories } from '@/components/dashboard/owner/LinkedRepositories';
import { VoucherTable } from '@/components/dashboard/owner/VoucherTable';
import { RecentActivity } from '@/components/dashboard/owner/RecentActivity';
import { Button } from '@/components/ui/button';
import { PlusCircle, Wallet } from 'lucide-react';

export default function OwnerDashboardPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold font-headline md:text-3xl">
            Overview
          </h1>
          <div className="flex items-center gap-2">
            <Button disabled>
              <Wallet className="mr-2 h-4 w-4" />
              Deposit Funds
            </Button>
            <Button variant="outline">
              <PlusCircle className="mr-2 h-4 w-4" />
              Link Repository
            </Button>
          </div>
        </div>

        <OverviewCards />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <VoucherTable />
          </div>
          <div className="lg:col-span-1">
            <div className="flex flex-col gap-6">
              <LinkedRepositories />
              <RecentActivity />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
