import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { UserContext } from "../context/UserContext";
import { styles, colors, combineStyles } from "../styles/theme";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const { isAdmin } = useContext(UserContext);

  useEffect(() => {
    // Cargar productos
    api.get("productos/")
      .then(res => setProductos(res.data))
      .catch(err => console.error("Error cargando productos:", err));

    // Cargar pedidos si es admin
    if (isAdmin) {
      api.get("pedidos/")
        .then(res => setPedidos(res.data))
        .catch(err => console.error("Error cargando pedidos:", err));
    }
  }, [isAdmin]);

  // Métricas
  const totalProductos = productos.length;
  const bajoStock = productos.filter(p => p.cantidad < 5).length;
  const totalPedidos = pedidos.length;
  const pedidosPendientes = pedidos.filter(p => p.estado === "PENDIENTE").length;

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div style={styles.container}>
          {/* Header */}
          <div>
            <h1 style={styles.h1}>
              {isAdmin ? "📊 Dashboard Administrativo" : "📊 Mi Dashboard"}
            </h1>
            <p style={{ color: "#666", fontSize: "14px" }}>
              Bienvenido a SIGIRL - Sistema de Gestión de Inventarios y Reactivos
            </p>
          </div>

          {/* VISTA ADMIN */}
          {isAdmin && (
            <>
              {/* Cards de Métricas */}
              <div style={styles.row}>
                <div style={combineStyles(styles.card, styles.cardSuccess)}>
                  <h3 style={{ ...styles.h3, margin: "0 0 10px 0" }}>📦 Total Productos</h3>
                  <p style={{ fontSize: "32px", fontWeight: "700", margin: 0, color: colors.accent2 }}>
                    {totalProductos}
                  </p>
                </div>

                <div style={combineStyles(styles.card, styles.cardWarning)}>
                  <h3 style={{ ...styles.h3, margin: "0 0 10px 0" }}>⚠️ Bajo Stock</h3>
                  <p style={{ fontSize: "32px", fontWeight: "700", margin: 0, color: colors.warning }}>
                    {bajoStock}
                  </p>
                </div>

                <div style={combineStyles(styles.card, styles.cardSuccess)}>
                  <h3 style={{ ...styles.h3, margin: "0 0 10px 0" }}>📝 Total Pedidos</h3>
                  <p style={{ fontSize: "32px", fontWeight: "700", margin: 0, color: colors.accent2 }}>
                    {totalPedidos}
                  </p>
                </div>

                <div style={combineStyles(styles.card, styles.cardAdmin)}>
                  <h3 style={{ ...styles.h3, margin: "0 0 10px 0" }}>⏳ Pendientes</h3>
                  <p style={{ fontSize: "32px", fontWeight: "700", margin: 0, color: colors.danger }}>
                    {pedidosPendientes}
                  </p>
                </div>
              </div>

              {/* Tabla de Productos */}
              <div style={styles.card}>
                <h2 style={{ ...styles.h2, marginTop: 0 }}>Productos en inventario</h2>
                <table style={styles.table}>
                  <thead>
                    <tr style={{ backgroundColor: colors.primary }}>
                      <th style={{ ...styles.th, color: colors.text }}>Nombre</th>
                      <th style={{ ...styles.th, color: colors.text }}>Cantidad</th>
                      <th style={{ ...styles.th, color: colors.text }}>Categoría</th>
                      <th style={{ ...styles.th, color: colors.text }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productos.slice(0, 5).map(p => (
                      <tr key={p.id}>
                        <td style={styles.td}>
                          <strong>{p.nombre}</strong>
                        </td>
                        <td style={styles.td}>{p.cantidad}</td>
                        <td style={styles.td}>{p.categoria?.nombre || "N/A"}</td>
                        <td style={styles.td}>
                          <span
                            style={{
                              backgroundColor: p.cantidad < 5 ? colors.danger : colors.accent2,
                              color: colors.text,
                              padding: "4px 8px",
                              borderRadius: "4px",
                              fontSize: "12px"
                            }}
                          >
                            {p.cantidad < 5 ? "⚠️ Bajo" : "✅ OK"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tabla de Pedidos Pendientes */}
              <div style={styles.card}>
                <h2 style={{ ...styles.h2, marginTop: 0 }}>Pedidos por procesar</h2>
                <table style={styles.table}>
                  <thead>
                    <tr style={{ backgroundColor: colors.primary }}>
                      <th style={{ ...styles.th, color: colors.text }}>ID</th>
                      <th style={{ ...styles.th, color: colors.text }}>Producto</th>
                      <th style={{ ...styles.th, color: colors.text }}>Cantidad</th>
                      <th style={{ ...styles.th, color: colors.text }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pedidos
                      .filter(p => p.estado === "PENDIENTE")
                      .slice(0, 5)
                      .map(p => (
                        <tr key={p.id}>
                          <td style={styles.td}>#{p.id}</td>
                          <td style={styles.td}>{p.producto?.nombre || "Desconocido"}</td>
                          <td style={styles.td}>{p.cantidad}</td>
                          <td style={styles.td}>
                            <span
                              style={{
                                backgroundColor: colors.warning,
                                color: colors.text,
                                padding: "4px 8px",
                                borderRadius: "4px",
                                fontSize: "12px"
                              }}
                            >
                              {p.estado}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* VISTA USUARIO */}
          {!isAdmin && (
            <div style={styles.card}>
              <h2 style={{ ...styles.h2, marginTop: 0 }}>Mis Pedidos</h2>
              <p style={{ color: "#666" }}>
                Desde aquí puedes ver tus pedidos. Dirígete a la sección de Pedidos para crear uno nuevo.
              </p>
              <button
                onClick={() => (window.location.href = "/pedidos")}
                style={{ ...styles.button, ...styles.buttonPrimary }}
              >
                📝 Ir a Pedidos
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;