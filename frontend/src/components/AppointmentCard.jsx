import { api } from "../services/api";

export default function AppointmentCard({ appointment, onUpdate }) {
  async function updateStatus(status) {
    try {
      await api.patch(`/appointments/${appointment.id}/status`, {
        status,
      });

      // ✅ evita erro caso não exista
      if (typeof onUpdate === "function") {
        onUpdate();
      }
    } catch (error) {
      console.error("Erro ao atualizar status:", error);

      alert(error.response?.data?.error || "Erro ao atualizar status");
    }
  }

  async function deleteAppointment() {
    try {
      await api.delete(`/appointments/${appointment.id}`);

      // ✅ mesma proteção aqui
      if (typeof onUpdate === "function") {
        onUpdate();
      }
    } catch (error) {
      console.error("Erro ao deletar agendamento:", error);

      alert(error.response?.data?.error || "Erro ao deletar agendamento");
    }
  }

  return (
    <div className="appointment-card">
      <p>
        <strong>{appointment.date}</strong> — {appointment.hour}
      </p>

      <p>{appointment.name}</p>
      <p>{appointment.email}</p>
      <p>Status: {appointment.status}</p>

      <div className="actions">
        <button onClick={() => updateStatus("confirmed")}>Confirmar</button>

        <button onClick={() => updateStatus("canceled")}>Cancelar</button>

        <button onClick={deleteAppointment}>Deletar</button>
      </div>
    </div>
  );
}
