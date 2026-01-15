const Appointment = require("../models/appointment.model");
const Mail = require("../services/mail.service");

exports.create = async (req, res) => {
  const { date, time, email } = req.body;

  const id = await Appointment.create({ date, time, email });
  await Mail.sendConfirmation(email);

  res.status(201).json({ id });
};

exports.list = async (req, res) => {
  const data = await Appointment.findAll();
  res.json(data);
};

exports.updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  await Appointment.updateStatus(id, status);
  res.sendStatus(204);
};
