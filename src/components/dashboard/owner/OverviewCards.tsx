import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, GitFork, Ticket, CheckCircle } from "lucide-react";
import { mockVouchers, mockRepositories } from "@/lib/mock-data";

export function OverviewCards() {
  const availableBalance = 2.5; // Mock data
  const linkedRepos = mockRepositories.length;
  const vouchersIssued = mockVouchers.length;
  const vouchersClaimed = mockVouchers.filter(v => v.status === 'Claimed').length;

  const cardData = [
    {
      title: "Available Balance",
      value: `${availableBalance} ETH`,
      icon: Wallet,
    },
    {
      title: "Linked Repositories",
      value: linkedRepos,
      icon: GitFork,
    },
    {
      title: "Vouchers Issued",
      value: vouchersIssued,
      icon: Ticket,
    },
    {
      title: "Vouchers Claimed",
      value: vouchersClaimed,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cardData.map((card, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
