import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockCommits } from "@/lib/mock-data";

export function CommitsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Commits</CardTitle>
        <CardDescription>A list of your contributions and their reward status.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Repository / PR</TableHead>
              <TableHead>Commit</TableHead>
              <TableHead className="text-right">Reward</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCommits.map((commit) => (
              <TableRow key={commit.id}>
                <TableCell>
                  <div className="font-medium">{commit.repoName}</div>
                  <div className="text-sm text-muted-foreground">{commit.pullRequest}</div>
                </TableCell>
                <TableCell className="max-w-[250px] truncate">{commit.commitMessage}</TableCell>
                <TableCell className="text-right">
                  <div className="font-medium">${commit.rewardUSD.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">{commit.rewardETH} ETH</div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={commit.status} />
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    disabled={commit.status === 'Claimed'}
                  >
                    {commit.status === 'Claimed' ? 'Claimed' : 'Claim Reward'}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
