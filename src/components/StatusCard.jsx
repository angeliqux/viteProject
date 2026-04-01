// src/components/StatusCard.jsx

const STATUS_LIST = [
  { name: 'Serveur principal', pct: 98,  state: 'ok'   },
  { name: 'Base de données',   pct: 95,  state: 'ok'   },
  { name: 'Stockage docs',     pct: 74,  state: 'warn' },
  { name: 'Messagerie',        pct: 100, state: 'ok'   },
  { name: 'VPN entreprise',    pct: 0,   state: 'off'  },
];

const ACTIONS = [
  { id: 'planning', label: 'Nouveau planning', sub: 'Créer un créneau',   colorClass: 'ai-blue',   iconColor: '#185FA5' },
  { id: 'doc',      label: 'Ajouter un doc',   sub: 'Importer un fichier', colorClass: 'ai-green', iconColor: '#639922' },
  { id: 'message',  label: 'Nouveau message',  sub: "Écrire à l'équipe",  colorClass: 'ai-amber',  iconColor: '#BA7517' },
  { id: 'employe',  label: 'Ajouter employé',  sub: 'Créer un compte',    colorClass: 'ai-purple', iconColor: '#534AB7' },
];

export default function StatusCard({ onAction }) {
  return (
    <div className="card">
      {/* Statut système */}
      <div className="card-header">
        <span className="card-title">Statut système</span>
      </div>
      <div className="status-list">
        {STATUS_LIST.map((s) => (
          <div key={s.name} className="status-row">
            <span className="status-name">{s.name}</span>
            <div className="status-bar-bg">
              {s.state !== 'off' && (
                <div
                  className={`status-bar ${s.state === 'ok' ? 'bar-ok' : 'bar-warn'}`}
                  style={{ width: `${s.pct}%` }}
                />
              )}
            </div>
            <span className={`status-badge s-${s.state}`}>
              {s.state === 'ok' ? 'OK' : s.state === 'warn' ? `${s.pct}%` : 'Hors ligne'}
            </span>
          </div>
        ))}
      </div>

      {/* Actions rapides */}
      <div style={{ marginTop: '1.25rem' }}>
        <div className="card-title" style={{ marginBottom: 10 }}>Actions rapides</div>
        <div className="actions-grid">
          {ACTIONS.map((a) => (
            <button key={a.id} className="action-btn" onClick={() => onAction(a.id)}>
              <div className={`action-icon ${a.colorClass}`}>
                <ActionIcon id={a.id} color={a.iconColor} />
              </div>
              <div>
                <div className="action-label">{a.label}</div>
                <div className="action-sub">{a.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActionIcon({ id, color }) {
  if (id === 'planning') return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <path d="M8 2v4l3 3" stroke={color} strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="8" cy="8" r="6" stroke={color} strokeWidth="1.3"/>
    </svg>
  );
  if (id === 'doc') return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <rect x="3" y="2" width="10" height="12" rx="1" stroke={color} strokeWidth="1.3"/>
      <path d="M5 8h6M8 5v6" stroke={color} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
  if (id === 'message') return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <path d="M14 10a2 2 0 01-2 2H5l-3 3V4a2 2 0 012-2h8a2 2 0 012 2v6z" stroke={color} strokeWidth="1.3"/>
    </svg>
  );
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
      <circle cx="6" cy="5" r="3" stroke={color} strokeWidth="1.3"/>
      <path d="M1 14c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke={color} strokeWidth="1.3" strokeLinecap="round"/>
      <path d="M12 3v4M10 5h4" stroke={color} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}
