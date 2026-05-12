import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, participants, deleteEvent, markCompleted } = useApp();

  const event = events.find((e) => e.id === parseInt(id));

  if (!event) {
    return (
      <div>
        <div className="page-header">
          <h2>Event Not Found</h2>
          <p>The event you're looking for doesn't exist.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/events")}>
          Back to Events
        </button>
      </div>
    );
  }

  const eventParticipants = participants.filter(
    (p) => p.eventName === event.name,
  );

  const handleDelete = () => {
    if (
      window.confirm(
        "Are you sure you want to delete this event? This will also remove all associated participants.",
      )
    ) {
      deleteEvent(event.id);
      navigate("/events");
    }
  };

  const handleMarkCompleted = () => {
    markCompleted(event.id);
  };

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
            <h2>{event.name}</h2>
            <p>Detailed view of your event</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {event.status === "Upcoming" && (
              <button className="btn btn-success" onClick={handleMarkCompleted}>
                ✓ Mark Completed
              </button>
            )}
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete Event
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => navigate("/events")}
            >
              ← Back
            </button>
          </div>
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header">
            <h3>Event Details</h3>
          </div>
          <div style={{ padding: "20px 0" }}>
            <div className="event-detail-item">
              <span className="event-detail-label">Status</span>
              <span className={`badge badge-${event.status.toLowerCase()}`}>
                {event.status}
              </span>
            </div>
            <div className="event-detail-item">
              <span className="event-detail-label">📅 Date</span>
              <span>
                {new Date(event.date).toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="event-detail-item">
              <span className="event-detail-label">📍 Venue</span>
              <span>{event.venue}</span>
            </div>
            <div className="event-detail-item">
              <span className="event-detail-label">👤 Organizer</span>
              <span>{event.organizer}</span>
            </div>
            <div className="event-detail-item">
              <span className="event-detail-label">👥 Participants</span>
              <span>{eventParticipants.length} registered</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Quick Stats</h3>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              padding: "20px 0",
            }}
          >
            <div className="stat-mini">
              <div className="stat-mini-value">{eventParticipants.length}</div>
              <div className="stat-mini-label">Participants</div>
            </div>
            <div className="stat-mini">
              <div className="stat-mini-value">
                {Math.round(
                  (eventParticipants.length / participants.length) * 100,
                ) || 0}
                %
              </div>
              <div className="stat-mini-label">Of Total</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Registered Participants</h3>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
            {eventParticipants.length} participant
            {eventParticipants.length !== 1 ? "s" : ""}
          </span>
        </div>
        {eventParticipants.length === 0 ? (
          <div className="empty-state" style={{ padding: "40px 0" }}>
            <p>No participants registered yet.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Registration Date</th>
                </tr>
              </thead>
              <tbody>
                {eventParticipants.map((p, index) => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td style={{ color: "var(--muted)" }}>{p.email}</td>
                    <td style={{ color: "var(--muted)" }}>
                      {new Date(p.id).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
