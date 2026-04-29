import PageHeader from "../components/PageHeader";
import { useAppContext } from "../context/AppContext";

function CoachesPage() {
  const { coaches } = useAppContext();

  return (
    <section className="panel-grid single">
      <article className="panel wide">
        <PageHeader
          eyebrow="Equipe sportive"
          title="Coachs et specialites"
          text="Base visuelle pour une future gestion RH ou planning."
        />
        <div className="coach-list">
          {coaches.map((coach) => (
            <article className="coach-row" key={coach.id}>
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

export default CoachesPage;
