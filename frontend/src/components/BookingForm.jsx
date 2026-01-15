import { useState } from "react";
import { api } from "../services/api";

export default function BookingForm({ date, hour, onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    try {
      setLoading(true);

      await api.post("/appointments", {
        date,
        hour,
        name,
        email,
        notes,
      });

      alert("Agendamento enviado com sucesso!");
    } catch (error) {
      alert("Erro ao agendar", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3>Confirmar agendamento</h3>

      <p>
        📅 {date} ⏰ {hour}
      </p>

      <label>Nome</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <label>Email</label>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <label>Observações</label>
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />

      <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Enviando..." : "Confirmar"}
        </button>

        <button className="btn-danger" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
