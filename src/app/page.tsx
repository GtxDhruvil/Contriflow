import Link from 'next/link';
import { Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Icons } from '@/components/shared/icons';
import { DarkModeToggle } from '@/components/shared/dark-mode-toggle';

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <div className="absolute inset-0 -z-10 h-full w-full gradient-bg" />
      <header className="sticky top-0 z-40 w-full bg-transparent backdrop-blur-sm">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline text-white">ContriFlow</span>
          </Link>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-1">
              <DarkModeToggle />
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 pb-8 pt-6 text-center md:pb-12 md:pt-10 lg:py-32">
          <div className="absolute inset-0 -z-10 size-full bg-black/30" />
          <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Decentralized Rewards for <br className="hidden sm:inline" />
            Open-Source Contributions
          </h1>
          <p className="max-w-[700px] text-lg text-neutral-300 sm:text-xl">
            ContriFlow empowers project owners to reward contributors directly for their valuable work using a transparent, on-chain voucher system.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-white text-black hover:bg-neutral-200 h-12 px-8 text-base">
              <Link href="/owner">
                <Github className="mr-2 h-5 w-5" />
                Sign in with GitHub
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
