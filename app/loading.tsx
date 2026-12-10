export default function Loading() {
  return (
    <main className="shell state-page" aria-live="polite">
      <div className="loading-state" role="status">
        <span className="loading-state__spinner" aria-hidden="true" />
        <p>Getting something delicious ready...</p>
        <span className="loading-state__bar" aria-hidden="true" />
        <span className="loading-state__bar loading-state__bar--short" aria-hidden="true" />
      </div>
    </main>
  );
}
