// src/components/DocumentsCard.jsx

function DocIcon({ type }) {
  const cls   = type === 'pdf' ? 'doc-pdf' : type === 'xls' ? 'doc-xls' : 'doc-doc';
  const color = type === 'pdf' ? '#D85A30' : type === 'xls' ? '#639922' : '#378ADD';
  return (
    <div className={`doc-icon ${cls}`}>
      <svg width={14} height={14} viewBox="0 0 16 16" fill="none">
        <rect x="2" y="1" width="12" height="14" rx="2" stroke={color} strokeWidth="1.2"/>
        <path d="M5 5h6M5 8h6M5 11h4" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export default function DocumentsCard({ documents, onDocClick }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Documents récents</span>
        <button className="card-action">Voir tout →</button>
      </div>
      {documents.map((doc) => (
        <div key={doc.id} className="doc-item" onClick={() => onDocClick(doc)}>
          <DocIcon type={doc.type} />
          <div style={{ flex: 1 }}>
            <div className="doc-name">{doc.name}</div>
            <div className="doc-meta">{doc.meta}</div>
          </div>
          {doc.badge === 'new' && <span className="badge badge-new">Nouveau</span>}
          {doc.badge === 'upd' && <span className="badge badge-upd">Mis à jour</span>}
        </div>
      ))}
    </div>
  );
}
