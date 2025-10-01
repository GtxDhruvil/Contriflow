import Link from 'next/link';
import { Github, Award, GitCommit, ShieldCheck, ArrowRight, Zap, Combine, Users } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/shared/icons';
import { DarkModeToggle } from '@/components/shared/dark-mode-toggle';

export default function Home() {
  const features = [
    {
      icon: <GitCommit className="h-8 w-8 text-primary" />,
      title: 'Seamless GitHub Integration',
      description: 'Link your repositories and our bot will automatically track contributions from pull requests.',
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: 'Automated Voucher System',
      description: 'Reward contributors with on-chain vouchers for their merged pull requests, paid out in cryptocurrency.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Transparent & On-Chain',
      description: 'All reward transactions are recorded on-chain, providing a transparent and immutable ledger of contributions.',
    },
  ];

  const howItWorksOwner = [
    {
      icon: <Combine className="h-8 w-8 text-primary" />,
      title: 'Link Your Repository',
      description: 'Connect your GitHub repository and install the ContriFlow bot with a single click.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Set Reward Rules',
      description: 'Our bot automatically issues vouchers to contributors when their pull requests are merged.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Empower Contributors',
      description: 'Contributors can easily claim their rewards, fostering a motivated and engaged community.',
    },
  ]

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <div className="absolute inset-0 -z-10 h-full w-full bg-background dark:bg-slate-950">
        <div className="hero-grid" />
        <div className="starry-bg" />
        <div className="absolute inset-0 -z-10 h-full w-full gradient-bg" />
      </div>
      <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-cyan-400" />
            <span className="text-xl font-bold font-headline">ContriFlow</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-2">
               <Button asChild variant="ghost" className="hidden sm:inline-flex">
                 <Link href="#features">Features</Link>
               </Button>
               <Button asChild variant="ghost" className="hidden sm:inline-flex">
                 <Link href="#how-it-works">How It Works</Link>
               </Button>
               <Button asChild variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300">
                <Link href="/owner">
                  <Github className="mr-2 h-4 w-4" />
                  Sign In
                </Link>
              </Button>
              <DarkModeToggle />
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 pb-8 pt-6 text-center md:pb-12 md:pt-10 lg:py-32">
          <div className="corner-highlight corner-top-left hidden md:block" />
          <div className="corner-highlight corner-top-right hidden md:block" />
          <div className="corner-highlight corner-bottom-left hidden md:block" />
          <div className="corner-highlight corner-bottom-right hidden md:block" />
          
          <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Reward Open-Source <br className="hidden sm:inline" />
            <span className="text-cyan-400">Contributions Instantly</span>
          </h1>
          <p className="max-w-[700px] text-lg text-neutral-300 sm:text-xl">
            ContriFlow empowers project owners to reward contributors directly for their valuable work using a transparent, on-chain voucher system.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="h-12 px-8 text-base bg-cyan-400 text-slate-900 hover:bg-cyan-500">
              <Link href="/owner">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section id="features" className="container space-y-6 bg-slate-950/50 py-12 md:py-24 lg:py-32 rounded-lg">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
                Why ContriFlow?
              </h2>
              <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                We provide the tools to foster a vibrant open-source community by making contributor rewards simple, transparent, and automated.
              </p>
            </div>
            <div className="mx-auto grid justify-center gap-6 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
              {features.map((feature, i) => (
                <div key={i} className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50 p-2">
                  <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                    {feature.icon}
                    <div className="space-y-2">
                      <h3 className="font-bold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
        </section>
        
        <section id="how-it-works" className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto flex max-w-3xl flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              How It Works
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              A simple process for project owners to reward the contributors who build their communities.
            </p>
          </div>
          <div className="relative mt-12">
            <div className="absolute left-1/2 top-4 -ml-[1px] h-[calc(100%-2rem)] w-0.5 bg-slate-800" />
            {howItWorksOwner.map((step, i) => (
              <div key={i} className="relative flex items-center justify-center mb-12">
                <div className="absolute left-1/2 -ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400 text-slate-900 font-bold">
                  {i + 1}
                </div>
                <div className="w-2/5 rounded-lg border border-slate-800 bg-slate-900/50 p-6 shadow-md text-left ml-auto mr-12">
                  {step.icon}
                  <h3 className="mt-4 font-bold text-lg">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </div>
                <div className="w-2/5" />
              </div>
            ))}
          </div>
        </section>


        <section className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Ready to grow your community?
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Start rewarding your open-source contributors today. Create an account and link your first repository in minutes.
            </p>
            <Button asChild size="lg" className="h-12 px-8 text-base bg-cyan-400 text-slate-900 hover:bg-cyan-500">
              <Link href="/owner">
                Sign Up with GitHub
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-800 py-6 md:py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ContriFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5 text-muted-foreground hover:text-foreground" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
