// src/components/MessagesCard.jsx

const AV_CLASSES = ['av1', 'av2', 'av3', 'av4'];

function initials(name) {
  return name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}

export default function MessagesCard({ messages, onMsgClick }) {
  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Messages récents</span>
        <button className="card-action">Voir tout →</button>
      </div>
      {messages.map((msg, i) => (
        <div key={msg.id} className="msg-item" onClick={() => onMsgClick(msg)}>
          <div className={`msg-av ${AV_CLASSES[i % AV_CLASSES.length]}`}>
            {initials(msg.from)}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div className="msg-from">{msg.from}</div>
            <div className="msg-text">{msg.text}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5, flexShrink: 0 }}>
            <span className="msg-time">{msg.time}</span>
            {msg.unread && <div className="unread-dot" />}
          </div>
        </div>
      ))}
    </div>
  );
}
