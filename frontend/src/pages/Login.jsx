import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    api
      .post("/login", { email, password })
      .then((res) => {
        localStorage.setItem("adminToken", res.data.token);
        navigate("/admin");
      })
      .catch(() => {
        alert("Email ou senha inválidos");
      });
  }

  return (
    <div style={{ padding: 20 }} className="login-page">
      <h1>Admin</h1>
      <p>Área restrita</p>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <input
          type="password"
          placeholder="Senha"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button>Entrar</button>
      </form>
    </div>
  );
}
