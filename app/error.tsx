"use client";

import { useEffect } from "react";

export default function Error({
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
    <main className="shell state-page">
      <section className="message-state" aria-labelledby="error-title">
        <span className="message-state__emoji" aria-hidden="true">
          🫧
        </span>
        <p className="eyebrow">A SMALL KITCHEN MISHAP</p>
        <h1 id="error-title">That didn&apos;t go to plan.</h1>
        <p>
          Something went wrong while getting this page ready. Give it another
          try.
        </p>
        <button className="button-primary" onClick={() => reset()}>
          Try again <span aria-hidden="true">↻</span>
        </button>
      </section>
    </main>
  );
}
