import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

const initialEvents = [
  {
    id: 1,
    name: "Tech Summit 2025",
    date: "2025-08-15",
    venue: "Convention Center, Mumbai",
    organizer: "TechCorp India",
    status: "Upcoming",
  },
  {
    id: 2,
    name: "Design Sprint Workshop",
    date: "2025-06-20",
    venue: "The Hub, Bangalore",
    organizer: "UX Collective",
    status: "Upcoming",
  },
  {
    id: 3,
    name: "AI & ML Conference",
    date: "2025-04-10",
    venue: "IIT Delhi Auditorium",
    organizer: "AI Society",
    status: "Completed",
  },
  {
    id: 4,
    name: "Startup Pitch Night",
    date: "2025-03-22",
    venue: "Launchpad, Hyderabad",
    organizer: "Founders Club",
    status: "Completed",
  },
];

const initialParticipants = [
  {
    id: 1,
    name: "Pranjal Gautam",
    email: "pranjal11lko@gmail.com",
    eventName: "Tech Summit 2025",
  },
  {
    id: 2,
    name: "Piyush Kumar",
    email: "piyush2006@gmail.com",
    eventName: "Design Sprint Workshop",
  },
  {
    id: 3,
    name: "Prashant Kumar",
    email: "prashant2511@gmail.com",
    eventName: "AI & ML Conference",
  },
  {
    id: 4,
    name: "Avi Kumar",
    email: "avi2016@gmail.com",
    eventName: "Tech Summit 2025",
  },
];

export function AppProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [participants, setParticipants] = useState(initialParticipants);

  const addEvent = (event) => {
    setEvents((prev) => [
      ...prev,
      { ...event, id: Date.now(), status: "Upcoming" },
    ]);
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setParticipants((prev) => {
      const evt = events.find((e) => e.id === id);
      if (!evt) return prev;
      return prev.filter((p) => p.eventName !== evt.name);
    });
  };

  const markCompleted = (id) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: "Completed" } : e)),
    );
  };

  const addParticipant = (participant) => {
    setParticipants((prev) => [...prev, { ...participant, id: Date.now() }]);
  };

  const deleteParticipant = (id) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        events,
        participants,
        addEvent,
        deleteEvent,
        markCompleted,
        addParticipant,
        deleteParticipant,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
