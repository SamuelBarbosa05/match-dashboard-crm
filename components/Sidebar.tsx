"use client";

import { LayoutDashboard, Users, Target, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-white/10 min-h-screen p-6 hidden lg:flex flex-col">
      <div className="mb-10">
        <h1 className="text-2xl font-bold text-white">Match Sales</h1>
        <p className="text-slate-400 text-sm">CRM Dashboard</p>
      </div>

      <nav className="space-y-3">
        <MenuItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
        <MenuItem icon={<Users size={18} />} label="Leads" />
        <MenuItem icon={<Target size={18} />} label="Pipeline" />
        <MenuItem icon={<Settings size={18} />} label="Configurações" />
      </nav>
    </aside>
  );
}

function MenuItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition ${
        active
          ? "bg-blue-600 text-white"
          : "text-slate-300 hover:bg-white/10"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}