export function NotFoundView() {
  return (
    <main id="main-content" className="wrap not-found" tabIndex={-1}>
      <p className="meta">404</p>
      <h1>Page not found</h1>
      <p>Check the address or return to the Mochiku homepage.</p>
      <a className="button primary" href="/">Back to Mochiku</a>
    </main>
  );
}
