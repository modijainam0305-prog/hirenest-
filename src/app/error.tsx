"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center hero-bg px-4">
      <div className="max-w-md text-center glass-strong rounded-2xl p-10">
        <h1 className="text-2xl font-display text-gold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try refreshing.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => reset()}
            className="rounded-full btn-royal px-6 py-2.5 text-sm font-medium"
          >
            Try again
          </button>
          <Link href="/" className="rounded-full btn-ghost-glass px-6 py-2.5 text-sm font-medium">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
