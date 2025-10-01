import Link from 'next/link';
import { Github, Wallet, Zap, GitMerge } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/shared/icons';
import { DarkModeToggle } from '@/components/shared/dark-mode-toggle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const features = [
    {
      icon: <GitMerge className="h-8 w-8" />,
      title: 'Automated Rewards',
      description:
        'Link your GitHub repository and automatically send crypto rewards when pull requests are merged.',
    },
    {
      icon: <Wallet className="h-8 w-8" />,
      title: 'Simple Fund Management',
      description:
        'Deposit ETH directly into your project’s smart contract wallet. View your balance and transaction history with ease.',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Instant Payouts',
      description:
        'Contributors receive their rewards instantly upon their contribution being accepted. No more waiting for manual payouts.',
    },
  ];

  return (
    <div className="w-full bg-background text-foreground">
      <div
        className="absolute inset-0 -z-10 h-full w-full"
        style={{
          background:
            'radial-gradient(circle at top left, hsl(var(--primary) / 0.1), transparent 30%), radial-gradient(circle at bottom right, hsl(var(--accent) / 0.1), transparent 40%)',
        }}
      />
      <header className="sticky top-0 z-40 w-full border-b border-border/20 bg-background/60 backdrop-blur-sm">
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
            <div className="hidden sm:block">
              <DarkModeToggle />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container grid min-h-[calc(100vh-4rem)] items-center gap-12 py-12 text-center md:py-20 lg:grid-cols-2 lg:text-left">
          <div className="flex flex-col items-center gap-4 lg:items-start">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Reward GitHub Contributors
              <br />
              <span className="text-primary">With Crypto</span>
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
              Seamlessly connect your GitHub repositories with Ethereum wallets.
              Deposit ETH and automatically reward contributors when their PRs
              are merged.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/owner">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Icons.logo className="mx-auto h-64 w-64 text-primary opacity-10" />
          </div>
        </section>

        <section id="features" className="py-12 sm:py-24">
          <div className="container">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold md:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A simple and transparent process to reward your open-source
                heroes.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="transform-gpu border-border/20 bg-card/50 transition-transform duration-300 hover:-translate-y-2"
                >
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="rounded-full bg-primary/10 p-3 text-primary">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/20 py-6">
        <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center space-x-2">
            <Icons.logo className="h-6 w-6 text-primary" />
            <span className="text-md font-bold font-headline">
              ContriFlow
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ContriFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
