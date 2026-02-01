"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { validateEmail, validatePhone } from "@/utils/validation";

interface PartnershipFormData {
  nome: string;
  email: string;
  telefone: string;
  nomeEmpresa: string;
  areaAtuacao: string;
  mensagem: string;
  lgpd: boolean;
}

const inputBase =
  "w-full rounded-md border border-emerald-200 px-3 py-2 text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition";

export default function PartnershipForm() {
  const router = useRouter();

  const [formData, setFormData] = useState<PartnershipFormData>({
    nome: "",
    email: "",
    telefone: "",
    nomeEmpresa: "",
    areaAtuacao: "",
    mensagem: "",
    lgpd: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!touched) return;

    if (
      !formData.nome ||
      !formData.email ||
      !formData.telefone ||
      !formData.nomeEmpresa ||
      !formData.areaAtuacao
    ) {
      setErrorMsg("Preencha todos os campos obrigatórios (*).");
    } else if (!validateEmail(formData.email)) {
      setErrorMsg("E-mail inválido.");
    } else if (!validatePhone(formData.telefone)) {
      setErrorMsg("Telefone inválido.");
    } else if (!formData.lgpd) {
      setErrorMsg("Você deve concordar com a Política de Privacidade.");
    } else {
      setErrorMsg("");
    }
  }, [formData, touched]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setTouched(true);

    if (name === "telefone") {
      setFormData({ ...formData, telefone: value.replace(/[^\d]/g, "") });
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
        body: JSON.stringify({ formType: "PARCERIA", formData }),
      });

      if (!response.ok) throw new Error("Erro ao enviar.");
      router.push("/obrigado");
    } catch (err: any) {
      setErrorMsg(err.message || "Erro ao enviar.");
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

        {/* =======================
            DADOS PESSOAIS
        ======================= */}
        <fieldset className="space-y-6">
          <legend className="font-semibold text-emerald-800 border-b pb-2">
            Dados Pessoais
          </legend>

          <input
            name="nome"
            placeholder="Seu nome completo*"
            value={formData.nome}
            onChange={handleChange}
            className={inputBase}
          />

          <input
            type="email"
            name="email"
            placeholder="Seu melhor e-mail*"
            value={formData.email}
            onChange={handleChange}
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
        </fieldset>

        {/* =======================
            DADOS DA EMPRESA
        ======================= */}
        <fieldset className="space-y-6">
          <legend className="font-semibold text-emerald-800 border-b pb-2">
            Dados da Empresa
          </legend>

          <input
            name="nomeEmpresa"
            placeholder="Empresa / Escritório*"
            value={formData.nomeEmpresa}
            onChange={handleChange}
            className={inputBase}
          />

          <input
            name="areaAtuacao"
            placeholder="Área de atuação*"
            value={formData.areaAtuacao}
            onChange={handleChange}
            className={inputBase}
          />

          <textarea
            name="mensagem"
            placeholder="Mensagem (opcional)"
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
          {isSubmitting ? "ENVIANDO..." : "QUERO SER PARCEIRO"}
        </button>
      </form>
    </div>
  );
}

