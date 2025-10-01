import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { mockRepositories } from "@/lib/mock-data";
import { Separator } from "@/components/ui/separator";
import { GitFork } from "lucide-react";

export function LinkedRepositories() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Linked Repositories</CardTitle>
        <CardDescription>Manage bot installation for your repositories.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {mockRepositories.slice(0, 3).map((repo, index) => (
          <div key={repo.id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GitFork className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{repo.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={repo.status} />
                {repo.status === 'Not Installed' && (
                  <Button size="sm" variant="outline">Install Bot</Button>
                )}
              </div>
            </div>
            {index < mockRepositories.slice(0, 3).length - 1 && <Separator className="mt-4" />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
