import { useState } from "react";
import {
  getApiHealth,
  getDatabaseHealth,
} from "./services/healthService";
import "./App.css";

function App() {
  const [apiStatus, setApiStatus] = useState("Sin comprobar");
  const [databaseStatus, setDatabaseStatus] = useState("Sin comprobar");
  const [isLoading, setIsLoading] = useState(false);

  async function checkConnections() {
    setIsLoading(true);

    const [apiResult, databaseResult] = await Promise.allSettled([
      getApiHealth(),
      getDatabaseHealth(),
    ]);

    setApiStatus(
      apiResult.status === "fulfilled" &&
        apiResult.value.status === "ok"
        ? "Conectada"
        : "Error de conexión"
    );

    setDatabaseStatus(
      databaseResult.status === "fulfilled" &&
        databaseResult.value.database === "connected"
        ? "Conectada"
        : "Error de conexión"
    );

    setIsLoading(false);
  }

  return (
    <main className="connection-page">
      <section className="connection-card">
        <span className="project-label">FINANCE TRACKER</span>

        <h1>Estado del sistema</h1>

        <p className="connection-description">
          Comprobá la comunicación entre los servicios.
        </p>

        <div className="connection-status">
          <span>Frontend React</span>
          <strong>Activo</strong>
        </div>

        <div className="connection-status">
          <span>Backend FastAPI</span>
          <strong>{apiStatus}</strong>
        </div>

        <div className="connection-status">
          <span>Base de datos PostgreSQL</span>
          <strong>{databaseStatus}</strong>
        </div>

        <button
          type="button"
          onClick={checkConnections}
          disabled={isLoading}
        >
          {isLoading ? "Comprobando..." : "Comprobar conexión"}
        </button>
      </section>
    </main>
  );
}

export default App;