// src/components/Metrics.jsx

export default function Metrics({ employes, taches, docs, messages }) {
  return (
    <div className="metrics">
      <div className="metric">
        <div className="metric-label">Employés actifs</div>
        <div className="metric-val">{employes}</div>
        <div className="metric-delta delta-up">↑ +2 ce mois</div>
      </div>
      <div className="metric">
        <div className="metric-label">Tâches du jour</div>
        <div className="metric-val">{taches}</div>
        <div className="metric-delta delta-neutral">3 prioritaires</div>
      </div>
      <div className="metric">
        <div className="metric-label">Docs partagés</div>
        <div className="metric-val">{docs}</div>
        <div className="metric-delta delta-up">↑ +5 cette semaine</div>
      </div>
      <div className="metric">
        <div className="metric-label">Messages non lus</div>
        <div className="metric-val">{messages}</div>
        <div className="metric-delta delta-down">2 urgents</div>
      </div>
    </div>
  );
}
