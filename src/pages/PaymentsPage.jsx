import FormCard from "../components/FormCard";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";

function PaymentsPage() {
  const { addPayment, payments } = useAppContext();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    addPayment({
      member: formData.get("member"),
      amount: Number(formData.get("amount")),
      method: formData.get("method"),
      status: formData.get("status")
    });
    event.currentTarget.reset();
  };

  return (
    <section className="panel-grid">
      <FormCard
        title="Enregistrer un paiement"
        subtitle="Mock CRUD pour reception et administration."
      >
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Membre
            <input name="member" placeholder="Sara El Idrissi" required />
          </label>
          <label>
            Montant
            <input name="amount" type="number" min="0" placeholder="499" required />
          </label>
          <label>
            Methode
            <select name="method" defaultValue="Carte">
              <option>Carte</option>
              <option>Especes</option>
              <option>Virement</option>
            </select>
          </label>
          <label>
            Statut
            <select name="status" defaultValue="Paye">
              <option>Paye</option>
              <option>En attente</option>
            </select>
          </label>
          <button className="primary-btn" type="submit">
            Ajouter le paiement
          </button>
        </form>
      </FormCard>

      <TableCard
        eyebrow="Finance"
        title="Historique paiements"
        text="Base frontend pour la caisse et les relances."
        columns={["Membre", "Montant", "Methode", "Statut"]}
        rows={payments}
        renderRow={(row) => (
          <>
            <span>{row.member}</span>
            <span>{row.amount} MAD</span>
            <span>{row.method}</span>
            <span className={`status-pill ${row.status === "Paye" ? "ok" : "warn"}`}>
              {row.status}
            </span>
          </>
        )}
      />
    </section>
  );
}

export default PaymentsPage;
