const express = require("express");
const router = express.Router();

// mock inicial (depois vira banco)
let appointments = [];

router.post("/", (req, res) => {
  const { date, hour, name, email, notes } = req.body;

  if (!date || !hour || !name || !email) {
    return res.status(400).json({ error: "Dados obrigatórios faltando" });
  }

  const newAppointment = {
    id: Date.now(),
    date,
    hour,
    name,
    email,
    notes,
    status: "pending",
  };

  appointments.push(newAppointment);

  return res.status(201).json(newAppointment);
});

router.get("/", (req, res) => {
  res.json(appointments);
});

router.patch("/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const appointment = appointments.find((a) => a.id === Number(id));

  if (!appointment) {
    return res.status(404).json({ error: "Agendamento não encontrado" });
  }

  appointment.status = status;

  return res.status(200).json({
    success: true,
    appointment,
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const exists = appointments.some((a) => a.id === Number(id));

  if (!exists) {
    return res.status(404).json({ error: "Agendamento não encontrado" });
  }

  appointments = appointments.filter((a) => a.id !== Number(id));

  return res.status(204).send();
});

module.exports = router;
