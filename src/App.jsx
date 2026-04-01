// src/App.jsx
import { useState, useCallback } from 'react';
import Sidebar       from './components/Sidebar';
import Topbar        from './components/Topbar';
import Metrics       from './components/Metrics';
import PlanningCard  from './components/PlanningCard';
import DocumentsCard from './components/DocumentsCard';
import MessagesCard  from './components/MessagesCard';
import StatusCard    from './components/StatusCard';
import Modal         from './components/Modal';
import Toast         from './components/Toast';
import './index.css';

/* ── Données initiales ────────────────────────────────────── */
const INIT_EVENTS = [
  { id: 1, time: '09:00', title: 'Réunion équipe',         who: 'Salle B — 8 participants'   },
  { id: 2, time: '11:30', title: 'Appel client Dupont SA', who: 'Cadre — visioconférence'    },
  { id: 3, time: '14:00', title: 'Revue contrats Q2',      who: 'Juridique + RH'             },
  { id: 4, time: '17:00', title: 'Point hebdomadaire',     who: 'Direction — obligatoire'    },
];

const INIT_DOCS = [
  { id: 1, type: 'pdf', name: 'Contrat_Dupont_2026.pdf',   meta: 'Modifié hier · 2.4 Mo',      badge: 'new' },
  { id: 2, type: 'xls', name: 'Planning_RH_Avril.xlsx',    meta: 'Modifié lundi · 540 Ko',     badge: 'upd' },
  { id: 3, type: 'doc', name: 'Rapport_Q1_2026.docx',      meta: 'Il y a 3 jours · 1.1 Mo',   badge: null  },
  { id: 4, type: 'pdf', name: 'NDA_ClientMartin.pdf',       meta: 'Il y a 5 jours · 890 Ko',   badge: null  },
];

const INIT_MESSAGES = [
  { id: 1, from: 'Jean Lefebvre', text: 'Les documents pour le client Martin sont prêts à valider',  time: '09:12', unread: true  },
  { id: 2, from: 'Sophie Carron', text: 'Rappel : réunion reportée à 14h30 salle A',                 time: '08:45', unread: true  },
  { id: 3, from: 'Pierre Dumont', text: 'Facture client Dupont transmise par email',                  time: 'Hier',  unread: false },
  { id: 4, from: 'Laura Bernard', text: 'Pouvez-vous valider le planning de mai avant vendredi ?',    time: 'Hier',  unread: true  },
];

const INIT_NOTIFS = [
  { id: 1, text: 'Jean Lefebvre vous a envoyé un message',      time: 'il y a 5 min',  unread: true  },
  { id: 2, text: 'Nouveau document partagé : Contrat_Dupont',   time: 'il y a 30 min', unread: true  },
  { id: 3, text: "Rappel : réunion à 14h00 aujourd'hui",         time: 'il y a 1h',     unread: false },
];

/* ── Composant principal ──────────────────────────────────── */
export default function App() {
  const [activePage, setActivePage] = useState('Accueil');

  // Données
  const [events,   setEvents]   = useState(INIT_EVENTS);
  const [docs,     setDocs]     = useState(INIT_DOCS);
  const [messages, setMessages] = useState(INIT_MESSAGES);
  const [notifs,   setNotifs]   = useState(INIT_NOTIFS);

  // Métriques
  const [nbEmployes, setNbEmployes] = useState(47);
  const [nbTaches,   setNbTaches]   = useState(INIT_EVENTS.length);
  const [nbDocs,     setNbDocs]     = useState(INIT_DOCS.length);

  // UI
  const [modal,  setModal]  = useState(null); // { type, data }
  const [toast,  setToast]  = useState(null); // { message, type }

  // ── Toast ────────────────────────────────────────────────
  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const closeModal = () => setModal(null);

  // ── Navigation ───────────────────────────────────────────
  const handleNavigate = (page) => {
    setActivePage(page);
    if (page !== 'Accueil') showToast(`Section « ${page} » — bientôt disponible`, 'info');
  };

  // ── Notifications ────────────────────────────────────────
  const hasUnread = notifs.some((n) => n.unread);

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('Toutes les notifications sont marquées comme lues', 'success');
  };

  // ── Messages ─────────────────────────────────────────────
  const handleMsgClick = (msg) => {
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, unread: false } : m));
    setModal({ type: 'read-msg', data: msg });
  };

  const nbUnreadMessages = messages.filter((m) => m.unread).length;

  // ── Planning ─────────────────────────────────────────────
  const handleEventClick = (evt) => setModal({ type: 'event', data: evt });

  const addEvent = (evt) => {
    const newEvt = { id: Date.now(), ...evt };
    setEvents((prev) => [...prev, newEvt].sort((a, b) => a.time.localeCompare(b.time)));
    setNbTaches((n) => n + 1);
    showToast(`Créneau « ${evt.title} » ajouté !`, 'success');
    closeModal();
  };

  // ── Documents ────────────────────────────────────────────
  const handleDocClick = (doc) => setModal({ type: 'doc', data: doc });

  const addDoc = (doc) => {
    const newDoc = { id: Date.now(), ...doc, meta: "Ajouté à l'instant", badge: 'new' };
    setDocs((prev) => [newDoc, ...prev]);
    setNbDocs((n) => n + 1);
    showToast(`Document « ${doc.name} » importé !`, 'success');
    closeModal();
  };

  // ── Actions rapides ──────────────────────────────────────
  const handleAction = (id) => {
    const types = { planning: 'new-event', doc: 'new-doc', message: 'new-msg', employe: 'new-emp' };
    setModal({ type: types[id] });
  };

  // ── Rendu ────────────────────────────────────────────────
  return (
    <div className="layout">
      <Sidebar activePage={activePage} onNavigate={handleNavigate} />

      <div className="main">
        <Topbar
          activePage={activePage}
          onNotifClick={() => setModal({ type: 'notifs' })}
          hasUnread={hasUnread}
        />

        <div className="content">
          <div className="welcome">
            <h1>Bonjour, Marie 👋</h1>
            <p>Voici un résumé de votre journée et des dernières activités.</p>
          </div>

          <Metrics
            employes={nbEmployes}
            taches={nbTaches}
            docs={nbDocs}
            messages={nbUnreadMessages}
          />

          <div className="grid2">
            <PlanningCard  events={events}     onEventClick={handleEventClick} />
            <DocumentsCard documents={docs}    onDocClick={handleDocClick}     />
          </div>

          <div className="grid3">
            <MessagesCard messages={messages}  onMsgClick={handleMsgClick}    />
            <StatusCard   onAction={handleAction}                              />
          </div>
        </div>
      </div>

      {/* ── Modales ── */}
      {modal && (
        <Modal onClose={closeModal}>
          <ModalContent
            modal={modal}
            onClose={closeModal}
            onAddEvent={addEvent}
            onAddDoc={addDoc}
            onReply={(to) => { closeModal(); showToast(`Message envoyé à ${to} !`, 'success'); }}
            onJoin={(title) => { closeModal(); showToast(`Vous participez à « ${title} »`, 'success'); }}
            onDecline={(title) => { closeModal(); showToast(`Vous avez décliné « ${title} »`, 'warning'); }}
            onDownload={(name) => { closeModal(); showToast(`Téléchargement de « ${name} » simulé`, 'success'); }}
            onShare={(name, to) => { closeModal(); showToast(`« ${name} » partagé avec ${to} !`, 'success'); }}
            onSendMsg={(to) => { closeModal(); showToast(`Message envoyé à ${to} !`, 'success'); }}
            onAddEmp={(name) => { setNbEmployes((n) => n + 1); closeModal(); showToast(`Compte créé pour ${name} !`, 'success'); }}
            onMarkAllRead={markAllRead}
            notifs={notifs}
            showToast={showToast}
          />
        </Modal>
      )}

      {/* ── Toast ── */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

/* ── Contenu des modales ─────────────────────────────────── */
function ModalContent({ modal, onClose, onAddEvent, onAddDoc, onReply, onJoin, onDecline, onDownload, onShare, onSendMsg, onAddEmp, onMarkAllRead, notifs, showToast }) {
  const [fields, setFields] = useState({});
  const set = (key, val) => setFields((f) => ({ ...f, [key]: val }));

  /* Lire un message */
  if (modal.type === 'read-msg') {
    const { from, text } = modal.data;
    const initials = from.split(' ').map((w) => w[0]).join('').slice(0, 2);
    return (
      <>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' }}>
          <div className="msg-av av1" style={{ width: 40, height: 40, fontSize: 14 }}>{initials}</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1a1a2e' }}>{from}</div>
            <div style={{ fontSize: 11, color: '#aaa' }}>Aujourd'hui</div>
          </div>
        </div>
        <div className="msg-preview">{text}</div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={() => { onClose(); setTimeout(() => onReply(from), 50); }}>Répondre</button>
          <button className="btn btn-ghost" onClick={onClose}>Fermer</button>
        </div>
      </>
    );
  }

  /* Détail événement */
  if (modal.type === 'event') {
    const { title, time, who } = modal.data;
    return (
      <>
        <div className="modal-title">📅 Détail de l'événement</div>
        <div className="msg-preview">
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</div>
          <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>🕐 {time}</div>
          <div style={{ fontSize: 12, color: '#666' }}>👥 {who}</div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-success" onClick={() => onJoin(title)}>Rejoindre</button>
          <button className="btn btn-danger"  onClick={() => onDecline(title)}>Décliner</button>
          <button className="btn btn-ghost"   onClick={onClose}>Fermer</button>
        </div>
      </>
    );
  }

  /* Détail document */
  if (modal.type === 'doc') {
    const { name, meta } = modal.data;
    return (
      <>
        <div className="modal-title">📄 Document</div>
        <div className="msg-preview">
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{name}</div>
          <div style={{ fontSize: 12, color: '#888' }}>{meta}</div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={() => onDownload(name)}>Télécharger</button>
          <button className="btn btn-purple"  onClick={() => { onClose(); setTimeout(() => {
            /* ouvre modale partage */
          }, 50); showToast(`Partage de « ${name} » — fonctionnalité à venir`, 'info'); }}>Partager</button>
          <button className="btn btn-ghost"   onClick={onClose}>Fermer</button>
        </div>
      </>
    );
  }

  /* Notifications */
  if (modal.type === 'notifs') {
    return (
      <>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div className="modal-title" style={{ marginBottom: 0 }}>Notifications</div>
          <button className="btn btn-ghost" style={{ fontSize: 11, padding: '4px 10px' }} onClick={onMarkAllRead}>
            Tout marquer comme lu
          </button>
        </div>
        {notifs.map((n) => (
          <div key={n.id} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid #f0f1f3', alignItems: 'flex-start' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: n.unread ? '#378ADD' : 'transparent', border: `1px solid ${n.unread ? '#378ADD' : '#ccc'}`, marginTop: 5, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, color: '#1a1a2e' }}>{n.text}</div>
              <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>{n.time}</div>
            </div>
          </div>
        ))}
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Fermer</button>
        </div>
      </>
    );
  }

  /* Nouveau planning */
  if (modal.type === 'new-event') {
    const submit = () => {
      if (!fields.title || !fields.date || !fields.time) { showToast('Veuillez remplir tous les champs', 'warning'); return; }
      onAddEvent({ time: fields.time, title: fields.title, who: fields.who || 'Non précisé' });
    };
    return (
      <>
        <div className="modal-title">📅 Nouveau créneau</div>
        <div className="field"><label>Titre de l'événement</label><input placeholder="Ex : Réunion client" onChange={(e) => set('title', e.target.value)} /></div>
        <div className="field"><label>Date</label><input type="date" onChange={(e) => set('date', e.target.value)} /></div>
        <div className="field"><label>Heure</label><input type="time" onChange={(e) => set('time', e.target.value)} /></div>
        <div className="field"><label>Participants</label><input placeholder="Ex : Jean, Sophie, RH…" onChange={(e) => set('who', e.target.value)} /></div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={submit}>Créer</button>
          <button className="btn btn-ghost"   onClick={onClose}>Annuler</button>
        </div>
      </>
    );
  }

  /* Nouveau document */
  if (modal.type === 'new-doc') {
    const submit = () => {
      if (!fields.name) { showToast('Veuillez saisir un nom de document', 'warning'); return; }
      onAddDoc({ name: fields.name, type: (fields.doctype || 'pdf').toLowerCase(), client: fields.client });
    };
    return (
      <>
        <div className="modal-title">📄 Importer un document</div>
        <div className="field"><label>Nom du document</label><input placeholder="Ex : Contrat_Martin_2026.pdf" onChange={(e) => set('name', e.target.value)} /></div>
        <div className="field">
          <label>Type</label>
          <select onChange={(e) => set('doctype', e.target.value)}>
            <option value="pdf">PDF</option>
            <option value="xls">Excel</option>
            <option value="doc">Word</option>
          </select>
        </div>
        <div className="field"><label>Client associé</label><input placeholder="Ex : Dupont SA" onChange={(e) => set('client', e.target.value)} /></div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={submit}>Importer</button>
          <button className="btn btn-ghost"   onClick={onClose}>Annuler</button>
        </div>
      </>
    );
  }

  /* Nouveau message */
  if (modal.type === 'new-msg') {
    const submit = () => {
      if (!fields.to || !fields.body) { showToast('Veuillez remplir les champs obligatoires', 'warning'); return; }
      onSendMsg(fields.to);
    };
    return (
      <>
        <div className="modal-title">✉️ Nouveau message</div>
        <div className="field"><label>Destinataire</label><input placeholder="Nom ou email…" onChange={(e) => set('to', e.target.value)} /></div>
        <div className="field"><label>Objet</label><input placeholder="Ex : Compte rendu réunion" onChange={(e) => set('subject', e.target.value)} /></div>
        <div className="field"><label>Message</label><textarea rows={4} placeholder="Votre message…" onChange={(e) => set('body', e.target.value)} /></div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={submit}>Envoyer</button>
          <button className="btn btn-ghost"   onClick={onClose}>Annuler</button>
        </div>
      </>
    );
  }

  /* Nouvel employé */
  if (modal.type === 'new-emp') {
    const submit = () => {
      if (!fields.first || !fields.last || !fields.email) { showToast('Veuillez remplir tous les champs', 'warning'); return; }
      onAddEmp(`${fields.first} ${fields.last}`);
    };
    return (
      <>
        <div className="modal-title">👤 Nouvel employé</div>
        <div className="field"><label>Prénom</label><input placeholder="Marie" onChange={(e) => set('first', e.target.value)} /></div>
        <div className="field"><label>Nom</label><input placeholder="Aubert" onChange={(e) => set('last', e.target.value)} /></div>
        <div className="field"><label>Email professionnel</label><input type="email" placeholder="m.aubert@corp.fr" onChange={(e) => set('email', e.target.value)} /></div>
        <div className="field">
          <label>Rôle</label>
          <select onChange={(e) => set('role', e.target.value)}>
            <option>Employé</option><option>Cadre</option><option>RH</option><option>Administrateur</option>
          </select>
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={submit}>Créer le compte</button>
          <button className="btn btn-ghost"   onClick={onClose}>Annuler</button>
        </div>
      </>
    );
  }

  return null;
}