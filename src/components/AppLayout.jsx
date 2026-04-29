import { NavLink, Outlet, useLocation } from "react-router-dom";
import { navItems } from "../data/appData";
import { useAppContext } from "../context/AppContext";
import StatGrid from "./StatGrid";
import clubHero from "../assets/club-hero.svg";

function AppLayout() {
  const location = useLocation();
  const { currentUser, isApiConnected, logout, overviewStats, members, classes, payments } =
    useAppContext();
  const activeLabel = navItems.find((item) => item.path === location.pathname)?.label || "Dashboard";
  const paidPayments = payments.filter((item) => item.status === "Paye").length;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">CF</div>
          <div>
            <p className="eyebrow">React Frontend</p>
            <h1>ClubFlow Sport</h1>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-badge">{item.short}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">Session</p>
          <h3>{currentUser.roleLabel}</h3>
          <p>{currentUser.name}</p>
          <p className={`api-status ${isApiConnected ? "online" : "offline"}`}>
            API {isApiConnected ? "connectee" : "mode mock local"}
          </p>
          <p className="sidebar-note">
            Frontend structure pour membres, abonnements, paiements, cours, IA
            et securite.
          </p>
          <button className="ghost-btn wide-btn" onClick={logout}>
            Se deconnecter
          </button>
        </div>

        <div className="sidebar-mini-stats">
          <article className="mini-stat-card">
            <strong>{members.length}</strong>
            <span>Membres</span>
          </article>
          <article className="mini-stat-card">
            <strong>{classes.length}</strong>
            <span>Cours</span>
          </article>
          <article className="mini-stat-card">
            <strong>{paidPayments}</strong>
            <span>Paiements</span>
          </article>
        </div>

        <div className="sidebar-footer">
          <span className="sidebar-dot" />
          ClubFlow React workspace
        </div>
      </aside>

      <main className="content">
        <section className="command-bar">
          <div className="command-meta">
            <span className="command-pill">ClubFlow Sport</span>
            <span className="command-separator">/</span>
            <span className="command-current">{activeLabel}</span>
          </div>
          <div className="command-actions">
            <button className="ghost-btn command-btn" type="button">
              Exporter
            </button>
            <button className="primary-btn command-btn" type="button">
              Nouvelle action
            </button>
          </div>
        </section>

        <section className="hero hero-panel">
          <div className="hero-main">
            <div className="hero-copy-block">
              <p className="eyebrow">Current route</p>
              <h2>{activeLabel}</h2>
              <p className="hero-copy">
                Base frontend prete a evoluer vers une integration Django REST
                API avec auth JWT et CRUD reel.
              </p>
              <div className="hero-pills">
                <span className="hero-pill">Role: {currentUser.roleLabel}</span>
                <span className={`hero-pill ${isApiConnected ? "success" : "warning"}`}>
                  {isApiConnected ? "Backend synchronise" : "Mode autonome"}
                </span>
              </div>
            </div>
            <div className="hero-visual-card" aria-hidden="true">
              <img className="hero-visual" src={clubHero} alt="" />
              <div className="hero-visual-glow" />
            </div>
          </div>

          <div className="hero-metrics">
            <article className="hero-metric-card">
              <strong>{members.length}</strong>
              <span>Membres</span>
            </article>
            <article className="hero-metric-card">
              <strong>{classes.length}</strong>
              <span>Cours</span>
            </article>
            <article className="hero-metric-card">
              <strong>{paidPayments}</strong>
              <span>Paiements payes</span>
            </article>
          </div>
        </section>

        <StatGrid items={overviewStats} />
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
