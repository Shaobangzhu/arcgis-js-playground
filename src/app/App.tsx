import { Link, Outlet } from "react-router-dom";

export function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <nav aria-label="Main navigation" className="site-nav">
          <Link className="brand" to="/">
            ArcGIS JavaScript Playground
          </Link>
        </nav>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
