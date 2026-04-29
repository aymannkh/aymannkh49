import FormCard from "../components/FormCard";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";

function ClassesPage() {
  const { addClass, classes } = useAppContext();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    addClass({
      title: formData.get("title"),
      coach: formData.get("coach"),
      attendees: formData.get("attendees"),
      capacity: formData.get("capacity"),
      time: formData.get("time")
    });
    event.currentTarget.reset();
  };

  return (
    <section className="panel-grid">
      <FormCard
        title="Planifier un cours"
        subtitle="Creation mock d une seance avec capacite et horaire."
      >
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Intitule
            <input name="title" placeholder="Cross Force" required />
          </label>
          <label>
            Coach
            <input name="coach" placeholder="Coach Lina" required />
          </label>
          <label>
            Inscrits
            <input name="attendees" type="number" min="0" placeholder="10" required />
          </label>
          <label>
            Capacite
            <input name="capacity" type="number" min="1" placeholder="20" required />
          </label>
          <label className="full">
            Horaire
            <input name="time" placeholder="17:00 - 18:00" required />
          </label>
          <button className="primary-btn" type="submit">
            Ajouter le cours
          </button>
        </form>
      </FormCard>

      <TableCard
        eyebrow="Planning"
        title="Cours collectifs"
        text="Vue rapide pour l administration et les coachs."
        columns={["Cours", "Coach", "Participants", "Horaire"]}
        rows={classes}
        renderRow={(row) => (
          <>
            <span>{row.title}</span>
            <span>{row.coach}</span>
            <span>{row.attendees}/{row.capacity}</span>
            <span>{row.time}</span>
          </>
        )}
      />
    </section>
  );
}

export default ClassesPage;
