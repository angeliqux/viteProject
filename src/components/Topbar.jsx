// src/components/Topbar.jsx

export default function Topbar({ activePage, onNotifClick, hasUnread }) {
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
  const dateFormatted = today.charAt(0).toUpperCase() + today.slice(1);

  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{activePage}</div>
        <div className="topbar-date">{dateFormatted} — Siège social, Paris</div>
      </div>
      <div className="topbar-right">
        <button className="notif-btn" onClick={onNotifClick} title="Notifications">
          <svg width={20} height={20} viewBox="0 0 20 20" fill="none">
            <path d="M10 2a6 6 0 00-6 6v3l-1.5 2.5h15L16 11V8a6 6 0 00-6-6z" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M8 16.5a2 2 0 004 0" stroke="currentColor" strokeWidth="1.3"/>
          </svg>
          {hasUnread && <div className="notif-dot" />}
        </button>
        <div className="topbar-avatar">MA</div>
      </div>
    </header>
  );
}
