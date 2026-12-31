
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import "./App.css";
import Containers from "./pages/Containers";

function ComingSoon({ title }) {
  return (
    <div className="page-heading">
      <h1>{title}</h1>
      <p>This module is currently under development.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="ai-assistant" element={<ComingSoon title="AI Assistant" />} />
          <Route path="incidents" element={<ComingSoon title="Incidents" />} />
          <Route path="containers" element={<Containers />} />
          <Route path="kubernetes" element={<ComingSoon title="Kubernetes" />} />
          <Route path="pipelines" element={<ComingSoon title="Pipelines" />} />
          <Route path="monitoring" element={<ComingSoon title="Monitoring" />} />
          <Route path="knowledge-base" element={<ComingSoon title="Knowledge Base" />} />
          <Route path="settings" element={<ComingSoon title="Settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
