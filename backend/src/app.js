const express = require("express");
const cors = require("cors");

const appointmentsRoutes = require("./routes/appointments.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(authRoutes);

app.use("/appointments", appointmentsRoutes);

module.exports = app;
