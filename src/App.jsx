import { useState } from "react";
import {
  aiSuggestions,
  classes,
  coaches,
  members,
  navItems,
  payments,
  securityLogs,
  stats,
  subscriptions
} from "./data/mockData";

function App() {
  const [activeView, setActiveView] = useState("dashboard");

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">CF</div>
          <div>
            <p className="eyebrow">Plateforme React.js</p>
            <h1>ClubFlow Sport</h1>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeView === item.id ? "active" : ""}`}
              onClick={() => setActiveView(item.id)}
            >
              <span className="nav-badge">{item.short}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">Objectif PFA</p>
          <h3>Gestion intelligente d'un club sportif</h3>
          <p>
            Modules intégrés: membres, abonnements, paiements, cours, rôles,
            sécurité et recommandations IA.
          </p>
        </div>
      </aside>

      <main className="content">
        <section className="hero">
          <div>
            <p className="eyebrow">Vue administrateur</p>
            <h2>Plateforme de gestion pour club sportif</h2>
            <p className="hero-copy">
              Une première version frontend orientée dashboard opérationnel, avec
              visualisation rapide des membres, des paiements et des activités.
            </p>
          </div>

          <div className="hero-actions">
            <button className="primary-btn">Ajouter un membre</button>
            <button className="ghost-btn">Planifier un cours</button>
          </div>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
              <span>{stat.delta}</span>
              <small>{stat.detail}</small>
            </article>
          ))}
        </section>

        {activeView === "dashboard" && <DashboardView />}
        {activeView === "members" && <MembersView />}
        {activeView === "subscriptions" && <SubscriptionsView />}
        {activeView === "payments" && <PaymentsView />}
        {activeView === "classes" && <ClassesView />}
        {activeView === "coaches" && <CoachesView />}
        {activeView === "ai" && <AiView />}
        {activeView === "security" && <SecurityView />}
      </main>
    </div>
  );
}

function DashboardView() {
  return (
    <section className="panel-grid">
      <article className="panel feature-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Pilotage</p>
            <h3>Vue globale du club</h3>
          </div>
          <span className="tag success">Système stable</span>
        </div>

        <div className="milestones">
          <div>
            <strong>248</strong>
            <span>Membres suivis</span>
          </div>
          <div>
            <strong>14</strong>
            <span>Cours aujourd'hui</span>
          </div>
          <div>
            <strong>97%</strong>
            <span>Paiements sécurisés</span>
          </div>
        </div>
      </article>

      <article className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Activité du jour</p>
            <h3>Flux opérationnel</h3>
          </div>
        </div>
        <ul className="timeline">
          <li>07:30 ouverture du club et synchronisation des accès</li>
          <li>09:00 lancement du cours HIIT complet</li>
          <li>12:00 suivi des renouvellements expirant sous 3 jours</li>
          <li>18:30 pic d'affluence sur cross training</li>
        </ul>
      </article>

      <article className="panel wide">
        <SectionTitle
          eyebrow="Focus"
          title="Membres à surveiller"
          text="Renouvellements, présence et engagement sportif."
        />
        <div className="table">
          <div className="table-row table-head">
            <span>Nom</span>
            <span>Objectif</span>
            <span>Formule</span>
            <span>Présence</span>
            <span>Statut</span>
          </div>
          {members.map((member) => (
            <div className="table-row" key={member.name}>
              <span>{member.name}</span>
              <span>{member.goal}</span>
              <span>{member.plan}</span>
              <span>{member.attendance}</span>
              <span className={`status-pill ${member.status === "Actif" ? "ok" : "warn"}`}>
                {member.status}
              </span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function MembersView() {
  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <SectionTitle
          eyebrow="Gestion des membres"
          title="Dossiers, objectifs et régularité"
          text="Base de travail pour espace réceptionniste et suivi membre."
        />
        <div className="member-cards">
          {members.map((member) => (
            <article className="member-card" key={member.name}>
              <div className="member-avatar">{member.name.slice(0, 1)}</div>
              <h3>{member.name}</h3>
              <p>{member.goal}</p>
              <div className="member-meta">
                <span>{member.plan}</span>
                <span>{member.attendance}</span>
              </div>
              <span className={`status-pill ${member.status === "Actif" ? "ok" : "warn"}`}>
                {member.status}
              </span>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

function SubscriptionsView() {
  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <SectionTitle
          eyebrow="Abonnements"
          title="Formules commercialisées"
          text="Présentation des packs avec positionnement prix et volume membres."
        />
        <div className="pricing-grid">
          {subscriptions.map((item) => (
            <article className="pricing-card" key={item.title}>
              <p className="eyebrow">{item.title}</p>
              <h3>{item.price}</h3>
              <p>{item.perks}</p>
              <strong>{item.members} abonnés</strong>
              <button className="ghost-btn wide-btn">Modifier la formule</button>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

function PaymentsView() {
  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <SectionTitle
          eyebrow="Paiements"
          title="Encaissements et suivi des statuts"
          text="Vision simple pour la réception et l'administration."
        />
        <div className="table">
          <div className="table-row table-head">
            <span>Membre</span>
            <span>Montant</span>
            <span>Méthode</span>
            <span>Statut</span>
          </div>
          {payments.map((payment) => (
            <div className="table-row" key={`${payment.member}-${payment.amount}`}>
              <span>{payment.member}</span>
              <span>{payment.amount}</span>
              <span>{payment.method}</span>
              <span className={`status-pill ${payment.status === "Payé" ? "ok" : "warn"}`}>
                {payment.status}
              </span>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function ClassesView() {
  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <SectionTitle
          eyebrow="Cours collectifs"
          title="Planning et capacité"
          text="Vue rapide sur l'occupation des séances programmées."
        />
        <div className="class-grid">
          {classes.map((item) => (
            <article className="class-card" key={item.title}>
              <div className="class-top">
                <h3>{item.title}</h3>
                <span className="tag">{item.seats}</span>
              </div>
              <p>{item.coach}</p>
              <strong>{item.time}</strong>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

function CoachesView() {
  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <SectionTitle
          eyebrow="Coachs"
          title="Équipe sportive"
          text="Répartition des spécialités et charge hebdomadaire."
        />
        <div className="coach-list">
          {coaches.map((coach) => (
            <article className="coach-row" key={coach.name}>
              <div>
                <h3>{coach.name}</h3>
                <p>{coach.specialty}</p>
              </div>
              <strong>{coach.load}</strong>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

function AiView() {
  return (
    <section className="panel-grid">
      <article className="panel">
        <SectionTitle
          eyebrow="Intelligence artificielle"
          title="Moteur de recommandation"
          text="Personnalisation selon objectif, niveau et historique."
        />
        <div className="ai-badge">
          <span>Input</span>
          <p>Objectifs sportifs, fréquence d'entraînement, progression.</p>
        </div>
        <div className="ai-badge">
          <span>Output</span>
          <p>Programme personnalisé, rythme conseillé, alertes de récupération.</p>
        </div>
      </article>

      <article className="panel">
        <SectionTitle
          eyebrow="Suggestions"
          title="Exemples générés"
          text="Mock de recommandations exploitables dans le dashboard."
        />
        <div className="suggestion-list">
          {aiSuggestions.map((suggestion) => (
            <article className="suggestion-card" key={suggestion.member}>
              <h3>{suggestion.member}</h3>
              <p>{suggestion.recommendation}</p>
              <span>Confiance {suggestion.confidence}</span>
            </article>
          ))}
        </div>
      </article>
    </section>
  );
}

function SecurityView() {
  return (
    <section className="panel-grid">
      <article className="panel">
        <SectionTitle
          eyebrow="Sécurité"
          title="Rôles et permissions"
          text="Administrateur, coach, réceptionniste et membre."
        />
        <div className="roles-grid">
          <div className="role-card">
            <strong>Administrateur</strong>
            <span>Gestion complète du système</span>
          </div>
          <div className="role-card">
            <strong>Coach</strong>
            <span>Programmes et cours collectifs</span>
          </div>
          <div className="role-card">
            <strong>Réceptionniste</strong>
            <span>Inscriptions et paiements</span>
          </div>
          <div className="role-card">
            <strong>Membre</strong>
            <span>Consultation et réservation</span>
          </div>
        </div>
      </article>

      <article className="panel">
        <SectionTitle
          eyebrow="Journalisation"
          title="Logs récents"
          text="Base d'un écran d'audit et de traçabilité."
        />
        <ul className="timeline">
          {securityLogs.map((log) => (
            <li key={log}>{log}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="panel-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h3>{title}</h3>
      </div>
      <p className="section-text">{text}</p>
    </div>
  );
}

export default App;
