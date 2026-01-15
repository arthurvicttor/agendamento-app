const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@admin.com" && password === "123456") {
    return res.json({ token: "admin-logado" });
  }

  return res.status(401).json({ error: "Credenciais inválidas" });
});

module.exports = router;
