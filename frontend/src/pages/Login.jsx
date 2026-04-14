import { useState, useContext } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { styles, colors } from "../styles/theme";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUser, setIsAdmin } = useContext(UserContext);

  const handleLogin = () => {
    setError("");
    api.post("token/", { username, password })
      .then(res => {
        console.log("✅ Login exitoso");
        localStorage.setItem("token", res.data.access);
        localStorage.setItem("username", username);
        
        // Obtener datos del usuario (is_staff)
        api.get("auth/user/")
          .then(userRes => {
            localStorage.setItem("is_staff", userRes.data.is_staff);
            setUser({ username, is_staff: userRes.data.is_staff });
            setIsAdmin(userRes.data.is_staff);
            
            setTimeout(() => {
              navigate(userRes.data.is_staff ? "/" : "/pedidos");
            }, 100);
          })
          .catch(() => {
            // Si no existe el endpoint, asumir usuario normal
            localStorage.setItem("is_staff", "false");
            setIsAdmin(false);
            setTimeout(() => navigate("/pedidos"), 100);
          });
      })
      .catch(err => {
        console.error("❌ Error en login:", err);
        setError("Credenciales incorrectas");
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
        <h2 style={{ ...styles.h2, color: colors.primary, textAlign: "center" }}>🔐 Login SIGIRL</h2>
        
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

        <input 
          placeholder="Usuario" 
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ ...styles.input, width: "100%", marginBottom: "10px", boxSizing: "border-box" }}
        />
        
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ ...styles.input, width: "100%", marginBottom: "20px", boxSizing: "border-box" }}
        />

        <button 
          onClick={handleLogin}
          style={{ 
            ...styles.button, 
            ...styles.buttonPrimary, 
            width: "100%",
            marginBottom: "15px"
          }}
        >
          Ingresar
        </button>

        <p style={{ textAlign: "center", color: "#666", fontSize: "14px" }}>
          ¿No tienes cuenta? <a href="/register" style={{ color: colors.accent, textDecoration: "none" }}>Regístrate aquí</a>
        </p>
      </div>
    </div>
  );
}

export default Login;