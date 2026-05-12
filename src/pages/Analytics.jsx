import { useApp } from "../context/AppContext";

export default function Analytics() {
  const { events, participants } = useApp();

  const totalEvents = events.length;
  const upcomingEvents = events.filter((e) => e.status === "Upcoming").length;
  const completedEvents = events.filter((e) => e.status === "Completed").length;
  const totalParticipants = participants.length;

  const eventsByMonth = events.reduce((acc, event) => {
    const month = new Date(event.date).toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
    });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});
  const participantsByEvent = participants.reduce((acc, p) => {
    acc[p.eventName] = (acc[p.eventName] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className="page-header">
        <h2>Analytics</h2>
        <p>Insights and statistics about your events and participants.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <span className="stat-icon">📊</span>
          <div className="stat-value">{totalEvents}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-card green">
          <span className="stat-icon">✅</span>
          <div className="stat-value">{completedEvents}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card pink">
          <span className="stat-icon">⏳</span>
          <div className="stat-value">{upcomingEvents}</div>
          <div className="stat-label">Upcoming</div>
        </div>
        <div className="stat-card yellow">
          <span className="stat-icon">👥</span>
          <div className="stat-value">{totalParticipants}</div>
          <div className="stat-label">Total Participants</div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <h3>Events by Month</h3>
          </div>
          <div style={{ padding: "20px 0" }}>
            {Object.entries(eventsByMonth).length === 0 ? (
              <p style={{ color: "var(--muted)", textAlign: "center" }}>
                No data available
              </p>
            ) : (
              <div className="chart-container">
                {Object.entries(eventsByMonth).map(([month, count]) => (
                  <div key={month} className="chart-bar">
                    <div className="chart-label">{month}</div>
                    <div
                      className="chart-bar-fill"
                      style={{
                        width: `${(count / Math.max(...Object.values(eventsByMonth))) * 100}%`,
                      }}
                    >
                      <span className="chart-value">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Participants by Event</h3>
          </div>
          <div style={{ padding: "20px 0" }}>
            {Object.entries(participantsByEvent).length === 0 ? (
              <p style={{ color: "var(--muted)", textAlign: "center" }}>
                No data available
              </p>
            ) : (
              <div className="chart-container">
                {Object.entries(participantsByEvent).map(([event, count]) => (
                  <div key={event} className="chart-bar">
                    <div className="chart-label" style={{ fontSize: "0.8rem" }}>
                      {event}
                    </div>
                    <div
                      className="chart-bar-fill"
                      style={{
                        width: `${(count / Math.max(...Object.values(participantsByEvent))) * 100}%`,
                      }}
                    >
                      <span className="chart-value">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Event Status Distribution</h3>
        </div>
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            padding: "30px 0",
          }}
        >
          <div className="pie-segment upcoming">
            <div className="pie-label">Upcoming</div>
            <div className="pie-value">{upcomingEvents}</div>
          </div>
          <div className="pie-segment completed">
            <div className="pie-label">Completed</div>
            <div className="pie-value">{completedEvents}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
