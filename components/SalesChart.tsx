"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { mes: "Jan", vendas: 18000 },
  { mes: "Fev", vendas: 24000 },
  { mes: "Mar", vendas: 21000 },
  { mes: "Abr", vendas: 32000 },
  { mes: "Mai", vendas: 29000 },
];

export default function SalesChart() {
  return (
    <div className="bg-white rounded-3xl p-6 h-80">
      <h2 className="text-xl font-bold text-slate-900 mb-6">
        Performance Comercial   
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="mes" />
          <Tooltip />
          <Area type="monotone" dataKey="vendas" stroke="#2563eb" fill="#93c5fd" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}