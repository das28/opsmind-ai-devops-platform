
import { useState, useEffect } from "react";
import { RefreshCw, Container } from "lucide-react";
import { getContainers } from "../services/api";
import "./Containers.css";

export default function Containers() {
  const [containers, setContainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  async function loadContainers() {
    setLoading(true);
    setError("");

    try {
      const data = await getContainers();
      setContainers(data);
    } catch {
      setError("Unable to connect to Docker API.");
    } finally {
      setLoading(false);
    }
  }

 
useEffect(() => {
  let active = true;

  getContainers()
    .then((data) => {
      if (active) {
        setContainers(data);
      }
    })
    .catch(() => {
      if (active) {
        setError("Unable to connect to Docker API.");
      }
    })
    .finally(() => {
      if (active) {
        setLoading(false);
      }
    });

  return () => {
    active = false;
  };
}, []);


  const total = containers.length;

  const running = containers.filter(
    (c) => c.status === "running"
  ).length;

  const exited = containers.filter(
    (c) => c.status === "exited"
  ).length;

  const failed = containers.filter(
    (c) => c.status === "exited" && c.exit_code !== 0
  ).length;

  const filteredContainers = containers.filter((c) => {
    const matchesSearch =
      `${c.name} ${c.image} ${c.id}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      c.status === statusFilter ||
      (statusFilter === "failed" &&
        c.status === "exited" &&
        c.exit_code !== 0);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="containers-page">
      <div className="containers-heading">
        <div>
          <h1><Container size={26} /> Containers</h1>
          <p>Monitor your Docker infrastructure</p>
        </div>

        <button
          className="container-refresh"
          onClick={loadContainers}
          disabled={loading}
        >
          <RefreshCw size={16} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && (
        <div className="container-error">{error}</div>
      )}

      <div className="container-stats">
        <div className="container-stat">
          <p>Total Containers</p>
          <h2>{total}</h2>
        </div>

        <div className="container-stat">
          <p>Running</p>
          <h2 className="container-green">{running}</h2>
        </div>

        <div className="container-stat">
          <p>Exited</p>
          <h2 className="container-orange">{exited}</h2>
        </div>

        <div className="container-stat">
          <p>Failed Exits</p>
          <h2 className="container-red">{failed}</h2>
        </div>
      </div>

      <div className="container-panel">
        <div className="container-filters">
          <input
            type="text"
            placeholder="Search containers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Containers</option>
            <option value="running">Running</option>
            <option value="exited">Exited</option>
            <option value="failed">Failed Exits</option>
          </select>
        </div>

        {loading ? (
          <p>Loading container information...</p>
        ) : error ? (
          <p>Data may be outdated. Please refresh.</p>
        ) : (
          <div className="container-table-wrapper">
            <table className="container-table">
              <thead>
                <tr>
                  <th>Container ID</th>
                  <th>Name</th>
                  <th>Image</th>
                  <th>Status</th>
                  <th>Exit Code</th>
                </tr>
              </thead>

              <tbody>
                {filteredContainers.map((c) => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td>{c.name}</td>
                    <td>{c.image}</td>
                    <td>
                      <span className={`container-status ${c.status}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>
                      {c.status === "exited" ? c.exit_code : "—"}
                    </td>
                  </tr>
                ))}

                {filteredContainers.length === 0 && (
                  <tr>
                    <td colSpan={5}>No matching containers.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
