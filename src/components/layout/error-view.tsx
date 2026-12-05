"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { StatusPage } from "./status-page";

export function ErrorView({ error, retry, homeHref = "/" }: { error: unknown; retry: () => void; homeHref?: string }) {
  useEffect(() => {
    // Stage 2: forward to an error-reporting service.
    console.error(error);
  }, [error]);
  return (
    <StatusPage
      code="Oops"
      title="Something went wrong."
      description="An unexpected error interrupted this page. You can try again, or come back in a moment."
      actions={
        <>
          <Button size="lg" onClick={() => retry()}>
            Try again
          </Button>
          <Button asChild size="lg" variant="outline" className="text-forest">
            <Link href={homeHref}>Go back</Link>
          </Button>
        </>
      }
    />
  );
}
