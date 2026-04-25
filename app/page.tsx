"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, Lock, Mail, ArrowRight } from "lucide-react";

export default function Home() {
  const router = useRouter();

  const [email, setEmail] = useState("admin@matchsales.com");
  const [password, setPassword] = useState("123456");

  function handleLogin(event: React.FormEvent) {
    event.preventDefault();

    if (!email || !password) {
      alert("Preencha e-mail e senha.");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <section className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center">
            <BarChart3 className="text-white" size={26} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Match Dashboard
            </h1>
            <p className="text-sm text-slate-500">
              CRM inteligente para times comerciais
            </p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-slate-700">
              E-mail
            </label>

            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                className="w-full outline-none text-slate-700"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Senha
            </label>

            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                className="w-full outline-none text-slate-700"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-blue-600 text-white py-3 font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition"
          >
            Entrar no dashboard
            <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-xs text-slate-400 mt-6 text-center">
          Projeto demonstrativo desenvolvido com Next.js, TypeScript e Tailwind.
        </p>
      </section>
    </main>
  );
}