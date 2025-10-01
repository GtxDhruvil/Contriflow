import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Status = 'Issued' | 'Claimed' | 'Revoked' | 'Pending' | 'Installed' | 'Not Installed';

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusStyles: Record<Status, string> = {
    Claimed: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800 hover:bg-emerald-100",
    Issued: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800 hover:bg-blue-100",
    Pending: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800 hover:bg-amber-100",
    Revoked: "bg-red-100 text-red-800 border-red-200 dark:bg-red-950 dark:text-red-400 dark:border-red-800 hover:bg-red-100",
    Installed: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800 hover:bg-emerald-100",
    'Not Installed': "bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 hover:bg-slate-100",
  };

  return (
    <Badge variant="outline" className={cn("capitalize font-normal", statusStyles[status], className)}>
      {status}
    </Badge>
  );
}
