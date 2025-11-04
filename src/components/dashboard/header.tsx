import Link from 'next/link';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/dashboard/user-nav';

export default function Header() {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-10">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-lg font-semibold md:text-base"
        >
          <Logo />
        </Link>
      </nav>
      {/* Add mobile menu trigger here if needed in future */}
      <div className="flex w-full items-center justify-end">
        <UserNav />
      </div>
    </header>
  );
}
