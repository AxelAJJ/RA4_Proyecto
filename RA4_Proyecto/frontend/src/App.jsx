import { useEffect, useState } from "react";

// El navegador del usuario se conecta al backend publicado en el puerto 8000
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  async function cargarUsuarios() {
    try {
      const res = await fetch(`${API_URL}/usuarios/`);
      if (!res.ok) throw new Error();
      const datos = await res.json();
      setUsuarios(datos.results ?? datos);
      setError("");
    } catch {
      setError("No se pudo conectar con el backend.");
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function registrar(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_URL}/usuarios/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email }),
      });
      if (!res.ok) {
        const datos = await res.json();
        setError(Object.values(datos).flat().join(" "));
        return;
      }
      setNombre("");
      setEmail("");
      cargarUsuarios();
    } catch {
      setError("No se pudo conectar con el backend.");
    }
  }

  return (
    <main className="contenedor">
      <header>
        <h1>Registro de Usuarios</h1>
        <p>React · Django · MySQL · Docker</p>
      </header>

      <section className="tarjeta">
        <h2>Nuevo usuario</h2>
        <form onSubmit={registrar}>
          <label>
            Nombre
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Ana López"
              required
            />
          </label>
          <label>
            Correo electrónico
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ana@correo.com"
              required
            />
          </label>
          <button type="submit">Registrar</button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="tarjeta">
        <h2>Usuarios registrados ({usuarios.length})</h2>
        {cargando ? (
          <p className="vacio">Cargando…</p>
        ) : usuarios.length === 0 ? (
          <p className="vacio">Aún no hay usuarios registrados.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Registro</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>{new Date(u.fecha_registro).toLocaleString("es-MX")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}
