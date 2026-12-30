
import { Bell, Search, CircleUserRound } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h2>Operations Center</h2>
        <p>Manage, monitor and troubleshoot infrastructure</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search resources..." />
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={22} />
        </button>

        <CircleUserRound size={30} />
      </div>
    </header>
  );
}
