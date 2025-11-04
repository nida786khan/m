"use client";

import { useAuth } from '@/hooks/use-auth';
import { redirect } from 'next/navigation';
import Header from '@/components/dashboard/header';
import { Loader2 } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
        <div className="w-full h-screen bg-background flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <Logo />
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        </div>
    );
  }

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
