
import {
  BrainCircuit,
  LayoutDashboard,
  Bot,
  AlertTriangle,
  Container,
  Boxes,
  GitBranch,
  Activity,
  BookOpen,
  Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "AI Assistant", path: "/ai-assistant", icon: Bot },
  { name: "Incidents", path: "/incidents", icon: AlertTriangle },
  { name: "Containers", path: "/containers", icon: Container },
  { name: "Kubernetes", path: "/kubernetes", icon: Boxes },
  { name: "Pipelines", path: "/pipelines", icon: GitBranch },
  { name: "Monitoring", path: "/monitoring", icon: Activity },
  { name: "Knowledge Base", path: "/knowledge-base", icon: BookOpen },
  { name: "Settings", path: "/settings", icon: Settings }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <BrainCircuit size={32} />
        <div>
          <h2>OpsMind AI</h2>
          <span>Intelligent DevOps Platform</span>
        </div>
      </div>

      <p className="menu-label">WORKSPACE</p>

      <nav className="navigation">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        Local Environment
      </div>
    </aside>
  );
}
