"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  validateEmail,
  validatePhone,
  validateCPF,
  validateCNPJ,
  validateMonetaryValue,
} from "@/utils/validation";

interface CreditRequestFormData {
  nome: string;
  cpf: string;
  empresa: string;
  cnpj: string;
  telefone: string;
  email: string;
  valor: string;
  prazo: string;
  motivo: string;
  mensagem: string;
  lgpd: boolean;
}

const inputBase =
  "w-full rounded-md border border-emerald-200 px-3 py-2 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition";

const srOnly = "sr-only";

export default function CreditRequestForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<CreditRequestFormData>({
    nome: "",
    cpf: "",
    empresa: "",
    cnpj: "",
    telefone: "",
    email: "",
    valor: "",
    prazo: "",
    motivo: "",
    mensagem: "",
    lgpd: false,
  });

  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!touched) return;

    if (
      !formData.nome ||
      !formData.cpf ||
      !formData.empresa ||
      !formData.cnpj ||
      !formData.telefone ||
      !formData.email ||
      !formData.valor ||
      !formData.prazo ||
      !formData.motivo
    ) {
      setErrorMsg("Preencha todos os campos obrigatórios (*).");
    } else if (!validateCPF(formData.cpf)) {
      setErrorMsg("CPF inválido.");
    } else if (!validateCNPJ(formData.cnpj)) {
      setErrorMsg("CNPJ inválido.");
    } else if (!validateEmail(formData.email)) {
      setErrorMsg("E-mail inválido.");
    } else if (!validatePhone(formData.telefone)) {
      setErrorMsg("Telefone inválido. Use DDD.");
    } else if (!validateMonetaryValue(formData.valor)) {
      setErrorMsg("Informe um valor válido.");
    } else if (Number(formData.prazo) <= 0) {
      setErrorMsg("Informe um prazo válido.");
    } else if (!formData.lgpd) {
      setErrorMsg("Você deve concordar com a Política de Privacidade.");
    } else {
      setErrorMsg("");
    }
  }, [formData, touched]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setTouched(true);

    if (["cpf", "cnpj", "prazo", "telefone"].includes(name)) {
      setFormData({ ...formData, [name]: value.replace(/[^\d]/g, "") });
      return;
    }

    if (name === "valor") {
      setFormData({ ...formData, valor: value.replace(/[^\d]/g, "") });
      return;
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched(true);
    if (errorMsg) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "CREDITO", formData }),
      });

      if (!response.ok) throw new Error("Erro ao enviar.");
      router.push("/obrigado");
    } catch (err: any) {
      setErrorMsg(err.message || "Erro ao enviar. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-xl border border-emerald-100">
      <form onSubmit={handleSubmit} className="p-8 space-y-10" noValidate>
        {errorMsg && (
          <div
            role="alert"
            className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium"
          >
            {errorMsg}
          </div>
        )}

        {/* DADOS PESSOAIS */}
        <fieldset className="space-y-6">
          <legend className="font-semibold text-emerald-800 border-b pb-2">
            Dados Pessoais
          </legend>

          <input
            name="nome"
            placeholder="Nome completo*"
            value={formData.nome}
            onChange={handleChange}
            className={inputBase}
          />

          <input
            name="cpf"
            placeholder="CPF*"
            value={formData.cpf}
            onChange={handleChange}
            inputMode="numeric"
            className={inputBase}
          />
        </fieldset>

        {/* DADOS DA EMPRESA */}
        <fieldset className="space-y-6">
          <legend className="font-semibold text-emerald-800 border-b pb-2">
            Dados da Empresa
          </legend>

          <input
            name="empresa"
            placeholder="Empresa / Razão Social*"
            value={formData.empresa}
            onChange={handleChange}
            className={inputBase}
          />

          <input
            name="cnpj"
            placeholder="CNPJ*"
            value={formData.cnpj}
            onChange={handleChange}
            inputMode="numeric"
            className={inputBase}
          />

          <input
            name="telefone"
            placeholder="Telefone / WhatsApp*"
            value={formData.telefone}
            onChange={handleChange}
            inputMode="numeric"
            className={inputBase}
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail*"
            value={formData.email}
            onChange={handleChange}
            className={inputBase}
          />
        </fieldset>

        {/* CRÉDITO */}
        <fieldset className="space-y-6">
          <legend className="font-semibold text-emerald-800 border-b pb-2">
            Informações do Crédito
          </legend>

          <input
            name="valor"
            placeholder="Valor solicitado (R$)*"
            value={formData.valor}
            onChange={handleChange}
            className={inputBase}
          />

          <input
            name="prazo"
            placeholder="Prazo em meses*"
            value={formData.prazo}
            onChange={handleChange}
            inputMode="numeric"
            className={inputBase}
          />

          <select
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            className={inputBase}
          >
            <option value="">Finalidade do crédito*</option>
            <option value="capital_de_giro">Capital de giro</option>
            <option value="investimento">Investimento</option>
            <option value="expansao">Expansão do negócio</option>
            <option value="quitacao">Quitação de dívidas</option>
            <option value="outros">Outros</option>
          </select>

          <textarea
            name="mensagem"
            placeholder="Mensagem complementar (opcional)"
            value={formData.mensagem}
            onChange={handleChange}
            rows={4}
            className={inputBase}
          />
        </fieldset>

        {/* LGPD */}
        <label className="flex items-start gap-3 text-sm text-neutral-600">
          <input
            type="checkbox"
            name="lgpd"
            checked={formData.lgpd}
            onChange={handleChange}
            className="mt-1 h-4 w-4 accent-emerald-600"
          />
          <span>
            Li e concordo com a{" "}
            <a
              href="/politica-de-privacidade"
              target="_blank"
              className="text-emerald-700 underline"
            >
              Política de Privacidade
            </a>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={isSubmitting || !!errorMsg}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-lg transition disabled:opacity-60"
        >
          {isSubmitting ? "ENVIANDO..." : "ENVIAR SOLICITAÇÃO"}
        </button>
      </form>
    </div>
  );
}
