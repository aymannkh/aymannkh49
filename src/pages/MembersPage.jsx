import FormCard from "../components/FormCard";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";
import membersVisual from "../assets/members-visual.svg";

function MembersPage() {
  const { addMember, members } = useAppContext();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    addMember({
      name: formData.get("name"),
      goal: formData.get("goal"),
      plan: formData.get("plan")
    });
    event.currentTarget.reset();
  };

  return (
    <section className="panel-grid">
      <article className="panel members-intro">
        <div className="page-visual-copy">
          <span className="eyebrow">Experience membre</span>
          <h3>Accueil, suivi et fidelisation des adherents</h3>
          <p className="section-text">
            Centralise les inscriptions, les objectifs sportifs et la regularite
            pour aider la reception et l encadrement a mieux suivre chaque membre.
          </p>
        </div>
        <div className="page-visual-card" aria-hidden="true">
          <img className="page-visual" src={membersVisual} alt="" />
        </div>
      </article>

      <FormCard
        title="Ajouter un membre"
        subtitle="Formulaire mock pour future creation via endpoint REST."
        badge="Create"
        footer="Les donnees saisies peuvent ensuite etre envoyees vers Django REST pour une creation reelle."
      >
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Nom complet
            <input name="name" placeholder="Imane Alaoui" required />
          </label>
          <label>
            Objectif
            <input name="goal" placeholder="Perte de poids" required />
          </label>
          <label className="full">
            Formule
            <select name="plan" defaultValue="Premium">
              <option>Standard</option>
              <option>Premium</option>
              <option>Elite</option>
            </select>
          </label>
          <button className="primary-btn" type="submit">
            Creer le membre
          </button>
        </form>
      </FormCard>

      <TableCard
        eyebrow="Gestion"
        title="Base membres"
        text="Liste des adherents avec statut et attendance."
        badge="Roster"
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
    </section>
  );
}

export default MembersPage;
