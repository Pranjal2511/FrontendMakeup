import { useState } from "react";
import { useApp } from "../context/AppContext";

function AddParticipantModal({ events, onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", email: "", eventName: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.eventName) {
      setError("All fields are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    onAdd(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Add Participant</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label>Participant Name</label>
            <input
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Email ID</label>
            <input
              name="email"
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group full">
            <label>Event</label>
            <select
              name="eventName"
              value={form.eventName}
              onChange={handleChange}
            >
              <option value="">Select an event...</option>
              {events.map((evt) => (
                <option key={evt.id} value={evt.name}>
                  {evt.name}
                </option>
              ))}
            </select>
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
          {events.length === 0 && (
            <p
              style={{
                color: "var(--warn)",
                fontSize: "0.82rem",
                gridColumn: "1/-1",
              }}
            >
              ⚠ No events available. Please add an event first.
            </p>
          )}
          <div className="form-actions">
            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              disabled={events.length === 0}
            >
              Add Participant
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

export default function Participants() {
  const { events, participants, addParticipant, deleteParticipant } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = participants.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.eventName.toLowerCase().includes(search.toLowerCase()),
  );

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
            <h2>Participants</h2>
            <p>View and manage event registrations.</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowModal(true)}
          >
            + Add Participant
          </button>
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <input
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            padding: "10px 16px",
            color: "var(--text)",
            fontFamily: "DM Sans, sans-serif",
            fontSize: "0.9rem",
            width: "100%",
            maxWidth: 380,
            outline: "none",
          }}
          placeholder="Search by name, email, or event..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Participant List</h3>
          <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
            {filtered.length} participant{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">◉</div>
            <h4>{search ? "No results found" : "No participants yet"}</h4>
            <p>
              {search
                ? "Try a different search term."
                : "Register participants by clicking Add Participant."}
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Event</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => (
                  <tr key={p.id}>
                    <td
                      style={{
                        color: "var(--muted)",
                        fontFamily: "Syne, sans-serif",
                        fontWeight: 700,
                        fontSize: "0.8rem",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td style={{ fontWeight: 500 }}>{p.name}</td>
                    <td style={{ color: "var(--muted)" }}>{p.email}</td>
                    <td>
                      <span
                        style={{
                          background: "var(--surface2)",
                          border: "1px solid var(--border)",
                          borderRadius: 99,
                          padding: "3px 10px",
                          fontSize: "0.78rem",
                          color: "var(--accent)",
                        }}
                      >
                        {p.eventName}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteParticipant(p.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <AddParticipantModal
          events={events}
          onClose={() => setShowModal(false)}
          onAdd={addParticipant}
        />
      )}
    </div>
  );
}
