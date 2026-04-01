// src/components/PlanningCard.jsx

const DOT_COLORS = ['dot-blue', 'dot-amber', 'dot-teal', 'dot-purple'];

export default function PlanningCard({ events, onEventClick }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Planning du jour</span>
        <button className="card-action">Voir tout →</button>
      </div>
      {events.map((evt, i) => (
        <div key={evt.id} className="agenda-item" onClick={() => onEventClick(evt)}>
          <span className="agenda-time">{evt.time}</span>
          <div className={`agenda-dot ${DOT_COLORS[i % DOT_COLORS.length]}`} />
          <div>
            <div className="agenda-name">{evt.title}</div>
            <div className="agenda-who">{evt.who}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
