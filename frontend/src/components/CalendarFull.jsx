import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function CalendarFull({ onSelectDate }) {
  return (
    <div className="card">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={(info) => {
          console.log("Dia clicado:", info.dateStr);
          onSelectDate(info.dateStr);
        }}
      />
    </div>
  );
}
