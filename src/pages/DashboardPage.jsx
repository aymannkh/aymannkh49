import PageHeader from "../components/PageHeader";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";
import clubHero from "../assets/club-hero.svg";

function DashboardPage() {
  const { classes, members, payments, securityLogs } = useAppContext();
  const timeline = [
    "Ouverture automatique du club et synchronisation des acces",
    "Suivi des renouvellements expirant sous 3 jours",
    "Verification des encaissements en attente",
    "Controle d occupation des cours collectifs"
  ];

  return (
    <section className="panel-grid">
      <article className="panel feature-panel">
        <PageHeader
          eyebrow="Pilotage"
          title="Vue globale du club"
          text="Resume operationnel de l activite quotidienne."
          badge="Overview"
        />
        <div className="feature-panel-layout">
          <div className="milestones">
            <div>
              <strong>{members.length}</strong>
              <span>Membres suivis</span>
            </div>
            <div>
              <strong>{classes.length}</strong>
              <span>Cours planifies</span>
            </div>
            <div>
              <strong>{payments.length}</strong>
              <span>Transactions</span>
            </div>
          </div>
          <div className="panel-visual-card" aria-hidden="true">
            <img className="panel-visual" src={clubHero} alt="" />
          </div>
        </div>
      </article>

      <article className="panel">
        <PageHeader
          eyebrow="Activite du jour"
          title="Flux operationnel"
          text="Actions prioritaires du dashboard."
        />
        <ul className="timeline">
          {timeline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <TableCard
        eyebrow="Monitoring"
        title="Membres a suivre"
        text="Suivi des objectifs, plans et regularite."
        columns={["Nom", "Objectif", "Formule", "Presence", "Statut"]}
        rows={members}
        renderRow={(row) => (
          <>
            <span>{row.name}</span>
            <span>{row.goal}</span>
            <span>{row.plan}</span>
            <span>{row.attendance}</span>
            <span className={`status-pill ${row.status === "Actif" ? "ok" : "warn"}`}>
              {row.status}
            </span>
          </>
        )}
      />

      <article className="panel">
        <PageHeader
          eyebrow="Audit"
          title="Journal recent"
          text="Dernieres actions tracees dans le systeme."
        />
        <ul className="timeline">
          {securityLogs.slice(0, 5).map((log) => (
            <li key={log}>{log}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

export default DashboardPage;
