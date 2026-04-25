"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  DollarSign,
  Loader2,
  Plus,
  Search,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import type { Lead, LeadStatus } from "@/data/leads";
import Sidebar from "@/components/Sidebar";
import SalesChart from "@/components/SalesChart";

async function fetchLeads(): Promise<Lead[]> {
  const response = await fetch("/api/leads");

  if (!response.ok) {
    throw new Error("Erro ao carregar leads");
  }

  return response.json();
}

export default function DashboardPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "Todos">("Todos");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: leads = [], isLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: fetchLeads,
  });

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.company.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "Todos" || lead.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [leads, search, statusFilter]);

  const totalLeads = leads.length;
  const totalValue = leads.reduce((acc, lead) => acc + lead.value, 0);
  const closedLeads = leads.filter((lead) => lead.status === "Fechado").length;
  const conversionRate =
    totalLeads > 0 ? Math.round((closedLeads / totalLeads) * 100) : 0;

  if (isLoading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="animate-spin text-blue-400" />
          <p className="text-slate-300">Carregando dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />

      <section className="flex-1 p-6 lg:p-8 space-y-8">
        <header className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
          <div>
            <p className="text-blue-400 font-medium">Match Sales CRM</p>
            <h1 className="text-3xl lg:text-4xl font-bold">
              Dashboard Comercial
            </h1>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Plataforma B2B para acompanhar leads, oportunidades e performance
              de vendas em tempo real.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 transition rounded-2xl px-5 py-3 font-semibold flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Novo Lead
          </button>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <Card title="Total de Leads" value={String(totalLeads)} icon={<Users />} />
          <Card
            title="Receita Potencial"
            value={totalValue.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
            icon={<DollarSign />}
          />
          <Card title="Leads Fechados" value={String(closedLeads)} icon={<Target />} />
          <Card title="Conversão" value={`${conversionRate}%`} icon={<TrendingUp />} />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <SalesChart />
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <BarChart3 className="text-blue-400" />
              <h2 className="text-xl font-bold">Resumo do Pipeline</h2>
            </div>

            <div className="space-y-4">
              <PipelineItem label="Novos" value="25%" />
              <PipelineItem label="Em contato" value="35%" />
              <PipelineItem label="Qualificados" value="20%" />
              <PipelineItem label="Fechados" value="20%" />
            </div>
          </div>
        </section>

        <section className="bg-white text-slate-900 rounded-3xl p-6 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold">Pipeline de Leads</h2>
              <p className="text-sm text-slate-500">
                Dados consumidos via API interna com React Query.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2 border border-slate-200 rounded-2xl px-4 py-3">
                <Search size={18} className="text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar lead..."
                  className="outline-none text-sm"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as LeadStatus | "Todos")
                }
                className="border border-slate-200 rounded-2xl px-4 py-3 text-sm outline-none bg-white"
              >
                <option>Todos</option>
                <option>Novo</option>
                <option>Em contato</option>
                <option>Qualificado</option>
                <option>Fechado</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <div
                key={lead.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border border-slate-200 rounded-2xl p-4 hover:bg-slate-50 transition"
              >
                <div>
                  <h3 className="font-bold text-slate-900">{lead.name}</h3>
                  <p className="text-sm text-slate-500">{lead.company}</p>
                  <p className="text-sm text-slate-400">{lead.email}</p>
                </div>

                <div className="flex flex-col md:items-end gap-2">
                  <span className="font-semibold text-slate-800">
                    {lead.value.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </span>

                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                    {lead.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6">
          <div className="bg-white text-slate-900 rounded-3xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold">Novo Lead</h2>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <div className="space-y-4">
              <input className="Input" placeholder="Nome do contato" />
              <input className="Input" placeholder="Empresa" />
              <input className="Input" placeholder="E-mail" />
              <input className="Input" placeholder="Valor estimado" />

              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full bg-blue-600 text-white rounded-2xl py-3 font-semibold hover:bg-blue-700 transition"
              >
                Salvar lead fictício
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Card({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white/10 border border-white/10 rounded-3xl p-5 hover:bg-white/15 transition">
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-300 text-sm">{title}</p>
        <div className="text-blue-400">{icon}</div>
      </div>

      <strong className="text-2xl font-bold">{value}</strong>
    </div>
  );
}

function PipelineItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-slate-300">{label}</span>
        <span className="text-white font-semibold">{value}</span>
      </div>

      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-blue-500 rounded-full" style={{ width: value }} />
      </div>
    </div>
  );
}