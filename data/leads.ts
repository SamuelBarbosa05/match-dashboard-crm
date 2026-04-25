export type LeadStatus = "Novo" | "Em contato" | "Qualificado" | "Fechado";

export type Lead = {
  id: number;
  name: string;
  company: string;
  email: string;
  value: number;
  status: LeadStatus;
};

export const leads: Lead[] = [
  {
    id: 1,
    name: "Carlos Mendes",
    company: "Vorp Solutions",
    email: "carlos@vorp.com",
    value: 12500,
    status: "Novo",
  },
  {
    id: 2,
    name: "Ana Ribeiro",
    company: "Alpha CRM",
    email: "ana@alphacrm.com",
    value: 8900,
    status: "Em contato",
  },
  {
    id: 3,
    name: "Marcos Lima",
    company: "SalesPro",
    email: "marcos@salespro.com",
    value: 15300,
    status: "Qualificado",
  },
  {
    id: 4,
    name: "Beatriz Costa",
    company: "Growth B2B",
    email: "beatriz@growthb2b.com",
    value: 21000,
    status: "Fechado",
  },
];