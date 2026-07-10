import { NavLink } from "react-router-dom";

import { LayoutDashboard, MessageSquare } from "lucide-react";

export default function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
      isActive ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"
    }`;

  return (
    <aside className="w-64 bg-white shadow-lg p-6">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">AI CRM</h1>

      <nav className="space-y-3">
        <NavLink to="/" className={linkStyle}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/log-interaction" className={linkStyle}>
          <MessageSquare size={20} />
          Log Interaction
        </NavLink>
      </nav>
    </aside>
  );
}
