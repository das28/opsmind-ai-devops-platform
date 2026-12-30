
import {
  Server,
  AlertTriangle,
  Rocket,
  Activity,
  BrainCircuit
} from "lucide-react";

import StatCard from "../components/StatCard";

export default function Dashboard() {
  return (
    <div className="dashboard">

      <div className="page-heading">
        <h1>Infrastructure Overview</h1>
        <p>Welcome to OpsMind AI Operations Center</p>
      </div>

      <p>Demo environment — sample statistics</p>

      <div className="stats-grid">

        <StatCard
          title="Active Services"
          value="12"
          icon={Server}
          color="#4ade80"
          description="Services running"
        />

        <StatCard
          title="Open Incidents"
          value="02"
          icon={AlertTriangle}
          color="#fbbf24"
          description="Requires attention"
        />

        <StatCard
          title="Deployments"
          value="24"
          icon={Rocket}
          color="#818cf8"
          description="Total deployments"
        />

        <StatCard
          title="Success Rate"
          value="98.5%"
          icon={Activity}
          color="#38bdf8"
          description="Pipeline reliability"
        />

      </div>

      <div className="ai-panel">
        <BrainCircuit size={30} />

        <h2>AI Troubleshooting Assistant</h2>

        <p>
          Analyze infrastructure errors, deployment
          failures and application logs.
        </p>

        <textarea
          placeholder="Describe your infrastructure issue..."
          rows={5}
        />

        <button className="primary-button" disabled>
          Analyze Incident (Coming Soon)
        </button>
      </div>

    </div>
  );
}
