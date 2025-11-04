import { redirect } from 'next/navigation';

export default function RootPage() {
  // The dashboard's layout will handle authentication checks.
  redirect('/dashboard');
}
