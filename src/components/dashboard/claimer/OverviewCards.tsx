import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Hourglass, GitFork } from "lucide-react";
import { mockCommits } from "@/lib/mock-data";

export function OverviewCards() {
  const totalClaimed = mockCommits
    .filter(c => c.status === 'Claimed')
    .reduce((sum, c) => sum + c.rewardUSD, 0);

  const pendingRewards = mockCommits
    .filter(c => c.status === 'Pending')
    .reduce((sum, c) => sum + c.rewardUSD, 0);
  
  const contributedRepos = new Set(mockCommits.map(c => c.repoName)).size;

  const cardData = [
    {
      title: "Total Claimed Rewards (USD)",
      value: `$${totalClaimed.toFixed(2)}`,
      icon: Award,
    },
    {
      title: "Pending Rewards (USD)",
      value: `$${pendingRewards.toFixed(2)}`,
      icon: Hourglass,
    },
    {
      title: "Repositories Contributed",
      value: contributedRepos,
      icon: GitFork,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
