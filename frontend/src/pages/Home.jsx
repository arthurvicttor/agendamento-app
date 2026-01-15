import { useState } from "react";
import CalendarFull from "../components/CalendarFull";
import TimeSlots from "../components/TimeSlots";
import BookingForm from "../components/BookingForm";

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedHour, setSelectedHour] = useState(null);

  return (
    <div className="container">
      <h1 className="page-title">Agende seu horário</h1>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
        <CalendarFull onSelectDate={setSelectedDate} />
        <TimeSlots
          date={selectedDate}
          selectedHour={selectedHour}
          onSelectHour={setSelectedHour}
        />
      </div>

      {selectedDate && selectedHour && (
        <BookingForm
          date={selectedDate}
          hour={selectedHour}
          onCancel={() => setSelectedHour(null)}
        />
      )}
    </div>
  );
}
