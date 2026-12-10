import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell state-page">
      <section className="message-state" aria-labelledby="not-found-title">
        <span className="message-state__emoji" aria-hidden="true">
          🥄
        </span>
        <p className="eyebrow">A LITTLE DETOUR</p>
        <h1 id="not-found-title">This recipe is off the menu.</h1>
        <p>
          We couldn&apos;t find that one. Head back to the recipe box and pick
          something tasty.
        </p>
        <Link className="button-primary" href="/">
          Back to NextBites <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
