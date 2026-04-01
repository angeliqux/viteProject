// src/components/Sidebar.jsx

const NAV_ITEMS = [
  {
    label: 'Principal',
    items: [
      { id: 'Accueil',    icon: <DashIcon /> },
      { id: 'Planning',   icon: <CalIcon /> },
      { id: 'Documents',  icon: <DocIcon /> },
      { id: 'Messages',   icon: <MsgIcon />, badge: 6 },
    ],
  },
  {
    label: 'Gestion',
    items: [
      { id: 'Clients',    icon: <UsersIcon /> },
      { id: 'Historique', icon: <ClockIcon /> },
    ],
  },
  {
    label: 'Admin',
    items: [
      { id: 'Paramètres', icon: <SettingsIcon /> },
    ],
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 20 20" fill="none" width={18} height={18}>
            <rect x="2" y="2" width="7" height="7" rx="2" fill="white" fillOpacity="0.9"/>
            <rect x="11" y="2" width="7" height="7" rx="2" fill="white" fillOpacity="0.6"/>
            <rect x="2" y="11" width="7" height="7" rx="2" fill="white" fillOpacity="0.6"/>
            <rect x="11" y="11" width="7" height="7" rx="2" fill="white" fillOpacity="0.9"/>
          </svg>
        </div>
        <div>
          <div className="logo-name">CorpSpace</div>
          <div className="logo-sub">Portail interne</div>
        </div>
      </div>

      {/* Navigation */}
      {NAV_ITEMS.map((section) => (
        <div key={section.label}>
          <div className="nav-label">{section.label}</div>
          {section.items.map((item) => (
            <button
              key={item.id}
              className={`nav-item${activePage === item.id ? ' active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.icon}
              {item.id}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </div>
      ))}

      {/* Profil utilisateur */}
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar">MA</div>
          <div>
            <div className="user-name">Marie Aubert</div>
            <div className="user-role">Cadre — RH</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ── Icônes SVG inline ── */
function DashIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="7" height="7" rx="1.5" fill="currentColor"/>
      <rect x="11" y="2" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5"/>
      <rect x="2" y="11" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5"/>
      <rect x="11" y="11" width="7" height="7" rx="1.5" fill="currentColor"/>
    </svg>
  );
}

function CalIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <rect x="3" y="4" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M3 8h14" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M7 2v3M13 2v3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function DocIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <path d="M5 3h8l4 4v10a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M13 3v4h4" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function MsgIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <path d="M17 13a2 2 0 01-2 2H6l-3 3V5a2 2 0 012-2h10a2 2 0 012 2v8z" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <circle cx="8" cy="7" r="3" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M2 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M14 3a3 3 0 010 6" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M18 17c0-2.7-1.8-5-4-5.7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M10 7v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}
