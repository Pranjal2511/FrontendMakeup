import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { events, participants } = useApp();

  const total = events.length;
  const upcoming = events.filter((e) => e.status === "Upcoming").length;
  const completed = events.filter((e) => e.status === "Completed").length;
  const totalParticipants = participants.length;

  const recentEvents = [...events].slice(-5).reverse();
  const recentParticipants = [...participants].slice(-5).reverse();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <div className="page-header">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back — here's your event overview.</p>
          </div>
          <span
            style={{ fontSize: "0.8rem", color: "var(--muted)", paddingTop: 6 }}
          >
            {today}
          </span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <span className="stat-icon">📅</span>
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-card pink">
          <span className="stat-icon">⏳</span>
          <div className="stat-value">{upcoming}</div>
          <div className="stat-label">Upcoming</div>
        </div>
        <div className="stat-card green">
          <span className="stat-icon">✅</span>
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card yellow">
          <span className="stat-icon">👥</span>
          <div className="stat-value">{totalParticipants}</div>
          <div className="stat-label">Participants</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <h3>Recent Events</h3>
            <span className="badge badge-upcoming">{upcoming} upcoming</span>
          </div>
          {recentEvents.length === 0 ? (
            <div className="empty-state" style={{ padding: "30px 0" }}>
              <p>No events yet.</p>
            </div>
          ) : (
            <div className="mini-list">
              {recentEvents.map((evt) => (
                <div key={evt.id} className="mini-list-item">
                  <div className="mini-list-item-left">
                    <span className="mini-list-item-name">{evt.name}</span>
                    <span className="mini-list-item-sub">
                      {evt.venue} ·{" "}
                      {new Date(evt.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <span className={`badge badge-${evt.status.toLowerCase()}`}>
                    {evt.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Recent Participants</h3>
            <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
              {totalParticipants} total
            </span>
          </div>
          {recentParticipants.length === 0 ? (
            <div className="empty-state" style={{ padding: "30px 0" }}>
              <p>No participants yet.</p>
            </div>
          ) : (
            <div className="mini-list">
              {recentParticipants.map((p) => (
                <div key={p.id} className="mini-list-item">
                  <div className="mini-list-item-left">
                    <span className="mini-list-item-name">{p.name}</span>
                    <span className="mini-list-item-sub">{p.email}</span>
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--muted)",
                      maxWidth: 110,
                      textAlign: "right",
                      lineHeight: 1.3,
                    }}
                  >
                    {p.eventName}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Event Status </h3>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {events.map((evt) => (
            <div
              key={evt.id}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <span className={`badge badge-${evt.status.toLowerCase()}`}>
                {evt.status}
              </span>
              <span style={{ fontSize: "0.85rem" }}>{evt.name}</span>
            </div>
          ))}
          {events.length === 0 && (
            <p style={{ color: "var(--muted)", fontSize: "0.875rem" }}>
              No events to display.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
