"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

/* ===============================
   💼 Produtos
================================ */
const CREDIT_PRODUCTS = [
  {
    id: "emprestimo",
    name: "Empréstimo Empresarial",
    min: 10000,
    max: 500000,
    step: 5000,
    monthsMin: 6,
    monthsMax: 48,
    monthsStep: 6,
    annualRate: 36,
    description:
      "Recursos para expandir operações, investir em equipamentos ou fortalecer fluxo de caixa.",
  },
  {
    id: "projetos",
    name: "Financiamento de Projetos",
    min: 20000,
    max: 2000000,
    step: 10000,
    monthsMin: 12,
    monthsMax: 180,
    monthsStep: 12,
    annualRate: 30,
    description:
      "Projetos de médio/longo prazo: infraestrutura, maquinário pesado, tecnologia.",
  },
  {
    id: "capital_giro",
    name: "Crédito Sob Medida (Capital de Giro)",
    min: 5000,
    max: 500000,
    step: 2500,
    monthsMin: 6,
    monthsMax: 48,
    monthsStep: 6,
    annualRate: 40,
    description:
      "Liquidez imediata para operação, fornecedores e oportunidades.",
  },
  {
    id: "antecipacao",
    name: "Antecipação de Recebíveis",
    min: 1000,
    max: 1000000,
    step: 1000,
    monthsMin: 1,
    monthsMax: 12,
    monthsStep: 1,
    annualRate: 28,
    description:
      "Antecipe recebíveis e receba capital imediato mantendo crédito saudável.",
  },
];

/* ===============================
   📊 PRICE
================================ */
const calcPriceInstallment = (
  principal: number,
  annualRate: number,
  months: number
) => {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const pow = Math.pow(1 + r, months);
  return (principal * r * pow) / (pow - 1);
};

/* ===============================
   💰 BRL
================================ */
const fmt = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export default function LoanSimulator() {
  const [type, setType] = useState(CREDIT_PRODUCTS[0].id);
  const [open, setOpen] = useState(false);

  const product = CREDIT_PRODUCTS.find((p) => p.id === type)!;

  const [amount, setAmount] = useState(product.min);
  const [months, setMonths] = useState(product.monthsMin);
  const [monthlyInterest, setMonthlyInterest] = useState(
    product.annualRate / 12
  );

  const installment = useMemo(
    () => calcPriceInstallment(amount, monthlyInterest * 12, months),
    [amount, months, monthlyInterest]
  );

  const total = installment * months;

  return (
    <section
      className="
        bg-gradient-to-br from-emerald-600 to-emerald-700
        p-5 md:p-6
        rounded-2xl shadow-xl
        border border-emerald-700
        max-w-[680px] mx-auto
        text-white
        overflow-x-hidden
      "
      aria-labelledby="loan-simulator-title"
    >
      <h2
        id="loan-simulator-title"
        className="text-2xl md:text-3xl font-extrabold text-center mb-2"
      >
        Simulador de Crédito
      </h2>

      <p className="text-center text-emerald-100 text-sm mb-5">
        Explore valores e prazos e encontre a melhor opção para sua empresa.
      </p>

      {/* ===============================
         TIPO
      ============================== */}
      <div className="mb-5 relative">
        <span className="block font-semibold text-lg mb-1">
          Tipo de Crédito
        </span>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="
            w-full px-4 py-3
            rounded-lg
            border border-emerald-500
            bg-emerald-800/80 text-white
            text-left truncate
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-lime-400
          "
        >
          {product.name}
        </button>

        <ul
          className={`
            absolute z-20 mt-2 w-full
            rounded-xl bg-white
            border border-emerald-200
            shadow-lg overflow-hidden
            transition-all duration-200
            ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}
          `}
        >
          {CREDIT_PRODUCTS.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => {
                  setType(p.id);
                  setAmount(p.min);
                  setMonths(p.monthsMin);
                  setMonthlyInterest(p.annualRate / 12);
                  setOpen(false);
                }}
                className={`
                  w-full px-4 py-4 text-left
                  transition-colors
                  ${
                    p.id === type
                      ? "bg-emerald-50 font-semibold text-emerald-800"
                      : "hover:bg-emerald-50 text-neutral-800"
                  }
                `}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>

        <p className="text-xs text-emerald-100 mt-2">
          {product.description}
        </p>
      </div>

      {/* ===============================
         SLIDERS
      ============================== */}
      {[
        {
          label: `Valor solicitado (${fmt(amount)})`,
          value: amount,
          min: product.min,
          max: product.max,
          step: product.step,
          onChange: setAmount,
        },
        {
          label: `Prazo (${months} meses)`,
          value: months,
          min: product.monthsMin,
          max: product.monthsMax,
          step: product.monthsStep,
          onChange: setMonths,
        },
        {
          label: `Taxa de Juros Mensal (${monthlyInterest.toFixed(2)}% a.m.)`,
          value: monthlyInterest,
          min: 1,
          max: 15,
          step: 0.1,
          onChange: setMonthlyInterest,
        },
      ].map((item, i) => (
        <label key={i} className="block mb-4">
          <span className="font-semibold text-lg">{item.label}</span>
          <input
            type="range"
            min={item.min}
            max={item.max}
            step={item.step}
            value={item.value}
            onChange={(e) => item.onChange(+e.target.value)}
            className="w-full mt-2 accent-lime-400 cursor-pointer"
          />
        </label>
      ))}

      {/* ===============================
         RESULTADO
      ============================== */}
      <div className="bg-white text-neutral-800 rounded-2xl p-5 text-center shadow">
        <p className="font-semibold">💳 Parcela estimada</p>
        <output className="block text-3xl md:text-4xl font-extrabold text-emerald-700 my-2">
          {fmt(installment)}
        </output>
        <p className="text-xs text-neutral-600">
          Total: {fmt(total)}
        </p>
      </div>

<div className="mt-6">
  <Button
    href="/contato"
    size="lg"
    className="
      w-full
      inline-flex
      items-center
      justify-center
      gap-2
      bg-primary
      text-primary-foreground
      hover:bg-primary/55
      active:bg-primary/45
      transition-colors
      focus-visible:ring-2
      focus-visible:ring-primary/50
    "
  >
    Solicitar Crédito
  </Button>
</div>


      <p className="text-xs text-emerald-100 text-center mt-4">
        (*) Simulação estimada — condições finais após análise de crédito.
      </p>
    </section>
  );
}
