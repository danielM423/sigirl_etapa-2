import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { styles, colors } from "../styles/theme";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.email || !form.password) {
      setError("Todos los campos son requeridos");
      return;
    }

    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    api.post("register/", form)
      .then(() => {
        setSuccess(true);
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch(err => {
        setError(err.response?.data?.error || "Error al registrar usuario");
      });
  };

  return (
    <div style={{ 
      ...styles.container, 
      justifyContent: "center", 
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#f1f5f9"
    }}>
      <div style={{ 
        ...styles.card, 
        width: "100%", 
        maxWidth: "400px",
        backgroundColor: colors.text,
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
      }}>
        <h2 style={{ ...styles.h2, color: colors.primary, textAlign: "center" }}>👤 Crear Cuenta</h2>
        
        {error && (
          <div style={{
            backgroundColor: colors.danger,
            color: colors.text,
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "15px",
            fontSize: "14px"
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            backgroundColor: colors.accent2,
            color: colors.text,
            padding: "10px",
            borderRadius: "6px",
            marginBottom: "15px",
            fontSize: "14px",
            textAlign: "center"
          }}>
            ✅ Usuario creado correctamente. Redirigiendo...
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input 
            name="username" 
            placeholder="Usuario" 
            value={form.username}
            onChange={handleChange} 
            style={{ ...styles.input, width: "100%", marginBottom: "10px", boxSizing: "border-box" }}
          />
          
          <input 
            name="email" 
            placeholder="Email" 
            type="email"
            value={form.email}
            onChange={handleChange} 
            style={{ ...styles.input, width: "100%", marginBottom: "10px", boxSizing: "border-box" }}
          />
          
          <input 
            name="password" 
            type="password" 
            placeholder="Contraseña (mín. 6 caracteres)" 
            value={form.password}
            onChange={handleChange} 
            style={{ ...styles.input, width: "100%", marginBottom: "20px", boxSizing: "border-box" }}
          />

          <button 
            type="submit"
            style={{ 
              ...styles.button, 
              ...styles.buttonSuccess, 
              width: "100%",
              marginBottom: "15px"
            }}
          >
            Registrarse
          </button>
        </form>

        <p style={{ textAlign: "center", color: "#666", fontSize: "14px" }}>
          ¿Ya tienes cuenta? <a href="/login" style={{ color: colors.accent, textDecoration: "none" }}>Inicia sesión aquí</a>
        </p>
      </div>
    </div>
  );
}

export default Register;