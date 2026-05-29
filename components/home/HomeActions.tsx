'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

export default function HomeActions() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return (
      <Link href="/dashboard">
        <Button size="lg">
          Go To Dashboard
        </Button>
      </Link>
    );
  }

  return (
    <>
      <Link href="/login">
        <Button size="lg" className="w-full sm:w-auto">
          Login
        </Button>
      </Link>

      <Link href="/register">
        <Button size="lg" variant="outline" className="w-full sm:w-auto">
          Register
        </Button>
      </Link>
    </>
  );
}