
import {
  LayoutDashboard,
  Users,
  Star,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      <p className="menu-label">MENU</p>

      <nav>
        <NavLink to="/" end className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/contacts" className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          <Users size={20} />
          All Contacts
        </NavLink>

        <NavLink to="/favorites" className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          <Star size={20} />
          Favorites
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          <Settings size={20} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
