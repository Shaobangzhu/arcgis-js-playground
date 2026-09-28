import { NavLink, Outlet } from "react-router-dom";

export function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <nav aria-label="Main navigation" className="site-nav">
          <NavLink className="brand" to="/">
            ArcGIS JavaScript Playground
          </NavLink>
          <NavLink className="nav-link" to="/">
            Labs
          </NavLink>
        </nav>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
