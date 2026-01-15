const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "SEU_EMAIL@gmail.com",
    pass: "SUA_SENHA_APP",
  },
});

exports.sendConfirmation = (email) => {
  return transporter.sendMail({
    from: "Agenda Clínica",
    to: email,
    subject: "Agendamento recebido",
    text: "Seu agendamento foi recebido e está em análise.",
  });
};
