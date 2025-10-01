import Link from 'next/link';
import { Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/shared/icons';
import { DarkModeToggle } from '@/components/shared/dark-mode-toggle';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <div
        className="absolute inset-0 -z-10 h-full w-full"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(var(--primary) / 0.1), transparent)',
        }}
      />
      <header className="sticky top-0 z-40 w-full bg-background/60 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">ContriFlow</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Button asChild>
              <Link href="/owner">
                <Github className="mr-2 h-4 w-4" />
                Sign in with GitHub
              </Link>
            </Button>
            <DarkModeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center gap-6 text-center">
          <div className="flex flex-col items-center gap-4">
            <Icons.logo className="h-16 w-16 text-primary" />
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Reward GitHub Contributors
              <br />
              <span className="text-primary">With Crypto</span>
            </h1>
          </div>
          <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
            Seamlessly connect your GitHub repositories with Ethereum wallets.
            Deposit ETH and automatically reward contributors when their PRs are
            merged.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg">
              <Link href="/owner">
                <Github className="mr-2 h-4 w-4" />
                Sign in with GitHub
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#">View Demo</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
