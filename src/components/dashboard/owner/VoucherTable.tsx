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
import { MoreHorizontal } from "lucide-react";
import { mockVouchers } from "@/lib/mock-data";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function VoucherTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voucher Management</CardTitle>
        <CardDescription>A list of all vouchers issued to contributors.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Repository / PR</TableHead>
              <TableHead>Issued To</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockVouchers.map((voucher) => (
              <TableRow key={voucher.id}>
                <TableCell>
                  <div className="font-medium">{voucher.repoName}</div>
                  <div className="text-sm text-muted-foreground">{voucher.pullRequest}</div>
                </TableCell>
                <TableCell>{voucher.issuedTo}</TableCell>
                <TableCell className="text-right">
                  <div className="font-medium">${voucher.amountUSD.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">{voucher.amountETH} ETH</div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={voucher.status} />
                </TableCell>
                <TableCell>{voucher.createdAt}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Revoke Voucher</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
