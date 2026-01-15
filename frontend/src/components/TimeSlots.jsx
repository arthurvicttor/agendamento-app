const HOURS = ["14:00", "15:00", "16:00", "17:00", "18:00"];

export default function TimeSlots({ date, selectedHour, onSelectHour }) {
  if (!date) {
    return (
      <div className="card">
        <p>Selecione um dia no calendário</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Horários disponíveis</h3>
      <p>{date}</p>

      <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
        {HOURS.map((hour) => (
          <button
            key={hour}
            className={`btn-primary ${
              selectedHour === hour ? "active-hour" : ""
            }`}
            onClick={() => onSelectHour(hour)}
          >
            {hour}
          </button>
        ))}
      </div>
    </div>
  );
}
