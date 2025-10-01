"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, LayoutDashboard, HandCoins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DarkModeToggle } from '@/components/shared/dark-mode-toggle';
import { UserNav } from '@/components/shared/UserNav';
import { Icons } from '@/components/shared/icons';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const navItems = [
    { href: '/owner', icon: LayoutDashboard, label: 'Owner Dashboard' },
    { href: '/claimer', icon: HandCoins, label: 'Claimer Dashboard' },
  ];

  const getPageTitle = () => {
    if (pathname.startsWith('/owner')) return 'Owner Dashboard';
    if (pathname.startsWith('/claimer')) return 'Claimer Dashboard';
    return 'Dashboard';
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <Icons.logo className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">ContriFlow</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground',
                  pathname.startsWith(item.href) && 'text-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <div className="flex items-center gap-4">
        <h1 className="hidden text-xl font-semibold font-headline md:block">{getPageTitle()}</h1>
      </div>
      <div className="ml-auto flex items-center gap-2 md:gap-4">
        <div className="hidden sm:block">
          <DarkModeToggle />
        </div>
        <UserNav />
      </div>
    </header>
  );
}
