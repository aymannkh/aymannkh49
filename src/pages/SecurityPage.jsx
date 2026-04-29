import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

function SecurityPage() {
  const { currentUser, securityLogs } = useAppContext();

  return (
    <section className="panel-grid">
      <article className="panel">
        <PageHeader
          eyebrow="Access control"
          title="Roles et permissions"
          text="Structure pour la couche securite et journalisation."
        />
        <div className="roles-grid">
          <div className={`role-card ${currentUser?.role === "admin" ? "selected" : ""}`}>
            <strong>Administrateur</strong>
            <span>Gestion complete du systeme</span>
          </div>
          <div className={`role-card ${currentUser?.role === "coach" ? "selected" : ""}`}>
            <strong>Coach</strong>
            <span>Programmes et cours collectifs</span>
          </div>
          <div className={`role-card ${currentUser?.role === "reception" ? "selected" : ""}`}>
            <strong>Receptionniste</strong>
            <span>Inscriptions, abonnements et paiements</span>
          </div>
          <div className="role-card">
            <strong>Membre</strong>
            <span>Consultation et inscription aux cours</span>
          </div>
        </div>
      </article>

      <article className="panel">
        <PageHeader
          eyebrow="Tracing"
          title="Logs recents"
          text="Simulation de journalisation securisee."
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

export default SecurityPage;
