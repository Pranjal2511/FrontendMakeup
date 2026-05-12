import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function AddEventModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    date: "",
    venue: "",
    organizer: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.date || !form.venue || !form.organizer) {
      setError("All fields are required.");
      return;
    }
    onAdd(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add New Event</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="form-grid">
          <div className="form-group full">
            <label>Event Name</label>
            <input
              name="name"
              placeholder="e.g. Tech Summit 2025"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Organizer</label>
            <input
              name="organizer"
              placeholder="Organizer name"
              value={form.organizer}
              onChange={handleChange}
            />
          </div>
          <div className="form-group full">
            <label>Venue</label>
            <input
              name="venue"
              placeholder="Venue address"
              value={form.venue}
              onChange={handleChange}
            />
          </div>
          {error && (
            <p
              style={{
                color: "var(--danger)",
                fontSize: "0.82rem",
                gridColumn: "1/-1",
              }}
            >
              {error}
            </p>
          )}
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSubmit}>
              Add Event
            </button>
            <button className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  const { events, addEvent, deleteEvent, markCompleted } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? events : events.filter((e) => e.status === filter);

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
            <h2>Events</h2>
            <p>Manage and track all your events.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Add Event
          </button>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {["All", "Upcoming", "Completed"].map((f) => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
        <span
          style={{
            marginLeft: "auto",
            fontSize: "0.82rem",
            color: "var(--muted)",
            alignSelf: "center",
          }}
        >
          {filtered.length} event{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">◈</div>
          <h4>No events found</h4>
          <p>Add your first event using the button above.</p>
        </div>
      ) : (
        <div className="events-grid">
          {filtered.map((evt) => (
            <Link
              key={evt.id}
              to={`/events/${evt.id}`}
              style={{ textDecoration: "none" }}
            >
              <div className="event-card">
                <div className="event-card-top">
                  <h4>{evt.name}</h4>
                  <span className={`badge badge-${evt.status.toLowerCase()}`}>
                    {evt.status}
                  </span>
                </div>
                <div className="event-meta">
                  <div className="event-meta-item">
                    <span className="event-meta-icon">📅</span>
                    {new Date(evt.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <div className="event-meta-item">
                    <span className="event-meta-icon">📍</span>
                    {evt.venue}
                  </div>
                  <div className="event-meta-item">
                    <span className="event-meta-icon">👤</span>
                    {evt.organizer}
                  </div>
                </div>
                <div className="event-actions">
                  {evt.status === "Upcoming" && (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={(e) => {
                        e.preventDefault();
                        markCompleted(evt.id);
                      }}
                    >
                      ✓ Complete
                    </button>
                  )}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      deleteEvent(evt.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {showModal && (
        <AddEventModal onClose={() => setShowModal(false)} onAdd={addEvent} />
      )}
    </div>
  );
}
