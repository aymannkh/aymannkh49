import FormCard from "../components/FormCard";
import PageHeader from "../components/PageHeader";
import TableCard from "../components/TableCard";
import { useAppContext } from "../context/AppContext";
import aiVisual from "../assets/ai-visual.svg";

function AiPage() {
  const { aiSuggestions, addAiSuggestion } = useAppContext();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    addAiSuggestion({
      member: formData.get("member"),
      recommendation: formData.get("recommendation"),
      confidence: formData.get("confidence")
    });
    event.currentTarget.reset();
  };

  return (
    <section className="panel-grid">
      <article className="panel">
        <PageHeader
          eyebrow="Intelligence artificielle"
          title="Moteur de recommandation"
          text="Mock frontend du module intelligent du cahier des charges."
          badge="AI Assist"
        />
        <div className="ai-panel-layout">
          <div className="ai-panel-details">
            <div className="ai-badge">
              <span>Input</span>
              <p>Objectif sportif, niveau, historique et frequence d entrainement.</p>
            </div>
            <div className="ai-badge">
              <span>Output</span>
              <p>Programme personnalise, recuperation, regularite et nutrition.</p>
            </div>
          </div>
          <div className="page-visual-card ai-visual-wrap" aria-hidden="true">
            <img className="page-visual ai-visual" src={aiVisual} alt="" />
          </div>
        </div>
      </article>

      <FormCard
        title="Generer une suggestion"
        subtitle="Simulation d une suggestion en local avant integration backend."
        badge="Prompt"
        footer="Cette zone peut evoluer vers un workflow branche a un service IA ou a une API metier."
      >
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Membre
            <input name="member" placeholder="Nom du membre" required />
          </label>
          <label>
            Confiance
            <input name="confidence" placeholder="92%" required />
          </label>
          <label className="full">
            Recommendation
            <textarea name="recommendation" rows="4" placeholder="Programme propose" required />
          </label>
          <button className="primary-btn" type="submit">
            Ajouter la suggestion
          </button>
        </form>
      </FormCard>

      <TableCard
        eyebrow="Sortie IA"
        title="Suggestions actuelles"
        text="Structure exploitable plus tard par une REST API."
        badge="Insights"
        columns={["Membre", "Recommendation", "Confiance"]}
        rows={aiSuggestions}
        renderRow={(row) => (
          <>
            <span>{row.member}</span>
            <span>{row.recommendation}</span>
            <span className="status-pill ok">{row.confidence}</span>
          </>
        )}
      />
    </section>
  );
}

export default AiPage;
