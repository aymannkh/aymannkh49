import FormCard from "../components/FormCard";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";

function SubscriptionsPage() {
  const { addSubscription, subscriptions } = useAppContext();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    addSubscription({
      title: formData.get("title"),
      price: Number(formData.get("price")),
      perks: formData.get("perks"),
      members: Number(formData.get("members"))
    });
    event.currentTarget.reset();
  };

  return (
    <section className="panel-grid">
      <FormCard
        title="Creer une formule"
        subtitle="Mock CRUD des abonnements commercialises."
      >
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Titre
            <input name="title" placeholder="Premium Plus" required />
          </label>
          <label>
            Prix MAD
            <input name="price" type="number" min="0" placeholder="599" required />
          </label>
          <label>
            Nombre adherents
            <input name="members" type="number" min="0" placeholder="40" required />
          </label>
          <label className="full">
            Avantages
            <textarea name="perks" rows="3" placeholder="Salle + cours + IA" required />
          </label>
          <button className="primary-btn" type="submit">
            Ajouter la formule
          </button>
        </form>
      </FormCard>

      <TableCard
        eyebrow="Commercial"
        title="Catalogue abonnements"
        text="Frontend pret pour brancher gestion reelle des formules."
        columns={["Formule", "Prix", "Avantages", "Adherents"]}
        rows={subscriptions}
        renderRow={(row) => (
          <>
            <span>{row.title}</span>
            <span>{row.price} MAD</span>
            <span>{row.perks}</span>
            <span>{row.members}</span>
          </>
        )}
      />
    </section>
  );
}

export default SubscriptionsPage;
