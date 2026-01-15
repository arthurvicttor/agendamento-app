export function Calendar({ appointments }) {
  if (!appointments || appointments.length === 0) {
    return <p>Nenhum agendamento encontrado.</p>;
  }

  const statusColors = {
    confirmado: "green",
    pendente: "orange",
    cancelado: "red",
  };

  return (
    <div>
      <h2>Horários Agendados</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {appointments.map((appointment) => (
          <li
            key={appointment.id}
            style={{
              marginBottom: 10,
              padding: 10,
              border: "1px solid #ccc",
              borderLeft: `6px solid ${statusColors[appointment.status]}`,
              borderRadius: 4,
            }}
          >
            <strong>Data:</strong> {appointment.date} <br />
            <strong>Horário:</strong> {appointment.time} <br />
            <strong>Email:</strong> {appointment.email} <br />
            <strong>Status:</strong>{" "}
            <span style={{ color: statusColors[appointment.status] }}>
              {appointment.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
