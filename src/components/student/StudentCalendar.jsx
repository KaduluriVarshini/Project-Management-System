import { useMemo, useState } from "react";
import "./StudentCalendar.css";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const events = [
  {
    title: "Draft Submission",
    project: "Climate Change Research",
    date: "2024-02-01",
    type: "success",
  },
  {
    title: "Final Presentation",
    project: "Climate Change Research",
    date: "2024-02-15",
    type: "danger",
  },
  {
    title: "Prototype Development",
    project: "Mobile App Prototype",
    date: "2024-02-15",
    type: "success",
  },
  {
    title: "App Submission",
    project: "Mobile App Prototype",
    date: "2024-02-28",
    type: "danger",
  },
];

function sameMonth(dateA, dateB) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth()
  );
}

export default function StudentCalendar() {
  const [viewDate, setViewDate] = useState(new Date(2024, 1, 1));
  const [selectedDay, setSelectedDay] = useState(null);

  const monthLabel = viewDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const monthDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = first.getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const cells = Array.from({ length: startOffset }, () => null);
    for (let day = 1; day <= totalDays; day += 1) {
      cells.push(day);
    }
    return cells;
  }, [viewDate]);

  const eventsInView = useMemo(
    () =>
      events
        .filter((event) => sameMonth(new Date(event.date), viewDate))
        .sort((a, b) => new Date(a.date) - new Date(b.date)),
    [viewDate]
  );

  const eventDays = useMemo(() => {
    const counter = {};
    eventsInView.forEach((event) => {
      const day = new Date(event.date).getDate();
      counter[day] = (counter[day] || 0) + 1;
    });
    return counter;
  }, [eventsInView]);

  const visibleEvents = useMemo(() => {
    if (!selectedDay) {
      return eventsInView;
    }
    return eventsInView.filter(
      (event) => new Date(event.date).getDate() === selectedDay
    );
  }, [eventsInView, selectedDay]);

  return (
    <div className="student-calendar-page">
      <header className="student-calendar-header">
        <h1>Calendar</h1>
        <p>Track your upcoming deadlines and milestones</p>
      </header>

      <section className="student-calendar-layout">
        <article className="student-calendar-card">
          <div className="student-calendar-month-row">
            <h2>{monthLabel}</h2>
            <div className="student-calendar-nav">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setViewDate((prev) => {
                    setSelectedDay(null);
                    return new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
                  })
                }
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() =>
                  setViewDate((prev) => {
                    setSelectedDay(null);
                    return new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
                  })
                }
              >
                →
              </button>
            </div>
          </div>

          <div className="student-calendar-weekdays">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="student-calendar-grid">
            {monthDays.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} className="empty" />;
              }

              const hasEvent = Boolean(eventDays[day]);
              return (
                <button
                  key={day}
                  type="button"
                  className={`student-calendar-day ${hasEvent ? "has-event" : ""} ${
                    selectedDay === day ? "selected" : ""
                  }`}
                  onClick={() => setSelectedDay(day)}
                  aria-label={`View events for ${monthLabel} ${day}`}
                >
                  <span>{day}</span>
                  {hasEvent && <small>•</small>}
                </button>
              );
            })}
          </div>
        </article>

        <aside className="student-calendar-events">
          <div className="student-events-head">
            <h2>{selectedDay ? `Events on ${monthLabel} ${selectedDay}` : "Upcoming Events"}</h2>
            {selectedDay && (
              <button type="button" onClick={() => setSelectedDay(null)}>
                Show all
              </button>
            )}
          </div>
          <div className="student-calendar-events-list">
            {visibleEvents.length > 0 ? (
              visibleEvents.map((event) => {
                const date = new Date(event.date);
                return (
                  <article key={`${event.title}-${event.date}`} className="student-event-card">
                    <p className="student-event-date">
                      <span className={`student-event-dot ${event.type}`} />
                      {date.toLocaleString("en-US", { month: "short" })} {date.getDate()}
                    </p>
                    <h3>{event.title}</h3>
                    <p className="student-event-project">{event.project}</p>
                  </article>
                );
              })
            ) : (
              <p className="student-event-empty">No events on the selected date.</p>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
