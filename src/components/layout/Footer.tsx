"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, MessageCircle, Instagram, Phone, Type } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [fontSize, setFontSize] = useState(100);

  useEffect(() => {
    const savedFontSize = localStorage.getItem("fontSizePreference");
    if (savedFontSize) {
      const newSize = parseInt(savedFontSize);
      setFontSize(newSize);
      document.documentElement.style.fontSize = `${(16 * newSize) / 100}px`;
    }
  }, []);

  const handleFontSizeChange = (newSize: number) => {
    setFontSize(newSize);
    localStorage.setItem("fontSizePreference", newSize.toString());
    document.documentElement.style.fontSize = `${(16 * newSize) / 100}px`;
  };

  const companyData = {
    email: "client@sapilending.com",
    whatsapp: "+5585991051074",
    phone: "(85) 99105-1074",
    instagramUrl: "https://instagram.com/sapiempresa",
    cnpj: "62.690.895/0001-90",
  };

  const footerLinks = {
    institucional: [
      { label: "Início", href: "/" },
      { label: "Quem Somos", href: "/quem-somos" },
      { label: "Blog", href: "/blog" },
      { label: "O Modelo ESC", href: "/foco-em-esc" },
    ],
    solucoes: [
      { label: "Nossos Serviços", href: "/servicos" },
      { label: "Programa de Parceria", href: "/programa-de-parceria" },
    ],
    suporte: [
      { label: "Perguntas Frequentes", href: "/perguntas-frequentes" },
      { label: "Contato", href: "/contato" },
    ],
    legal: [
      { label: "Política de Privacidade", href: "/politica-de-privacidade" },
      { label: "Termos de Uso", href: "/termos-de-uso" },
    ],
  };

  return (
    <footer className="bg-emerald-950 text-white">
      {/* Barra de acessibilidade */}
      <div className="bg-emerald-900/50 border-b border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Type
              aria-hidden="true"
              className="w-5 h-5 text-lime-400"
            />
            <span className="text-lg font-semibold">Ajustar Fonte:</span>
          </div>

          <div className="flex gap-2">
            {[85, 100, 120].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleFontSizeChange(size)}
                aria-pressed={fontSize === size}
                className={`px-4 py-1 rounded text-lg font-semibold
                  ${
                    fontSize === size
                      ? "bg-lime-400 text-emerald-950"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
              >
                {size === 85 ? "A-" : size === 100 ? "A" : "A+"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {/* Institucional */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-lime-400">
              Institucional
            </h4>
            <ul className="space-y-4">
              {footerLinks.institucional.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-lg text-emerald-100/85 hover:text-lime-400 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Soluções */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-lime-400">
              Soluções
            </h4>
            <ul className="space-y-4">
              {footerLinks.solucoes.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-lg text-emerald-100/85 hover:text-lime-400 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-lime-400">
              Suporte
            </h4>
            <ul className="space-y-4">
              {footerLinks.suporte.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-lg text-emerald-100/85 hover:text-lime-400 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-lime-400">
              Contato
            </h4>

            <ul className="space-y-5 mb-8">
              <li className="flex items-center gap-3">
                <Mail
                  aria-hidden="true"
                  className="w-5 h-5 text-emerald-300/70"
                />
                <a
                  href={`mailto:${companyData.email}`}
                  className="text-lg text-emerald-100/85 hover:text-lime-400"
                >
                  {companyData.email}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="w-5 h-5 text-emerald-300/70"
                />
                <a
                  href={`tel:${companyData.whatsapp}`}
                  className="text-lg text-emerald-100/85 hover:text-lime-400"
                >
                  {companyData.phone}
                </a>
              </li>
            </ul>

            <div className="flex gap-4">
              <a
                href={`mailto:${companyData.email}`}
                aria-label="Enviar e-mail"
                className="w-11 h-11 rounded-full bg-emerald-800/40
                hover:bg-lime-400 hover:text-emerald-950
                transition flex items-center justify-center"
              >
                <Mail aria-hidden="true" className="w-5 h-5" />
              </a>

              <a
                href={`https://wa.me/${companyData.whatsapp}`}
                aria-label="Falar no WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-emerald-800/40
                hover:bg-lime-400 hover:text-emerald-950
                transition flex items-center justify-center"
              >
                <MessageCircle aria-hidden="true" className="w-5 h-5" />
              </a>

              <a
                href={companyData.instagramUrl}
                aria-label="Instagram da Sapi Lending"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-emerald-800/40
                hover:bg-lime-400 hover:text-emerald-950
                transition flex items-center justify-center"
              >
                <Instagram aria-hidden="true" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-emerald-800/40 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-sm text-emerald-200/60">
  © {currentYear} Sapi Lending — CNPJ: 62.690.895/0001-90
</p>

<p className="text-sm text-emerald-200/60 max-w-2xl">
  Sapi Lending ESC, Ltda — Empresa Simples de Crédito registrada conforme a
  Lei Complementar nº 167/2019.
</p>


          <nav
            className="flex gap-6 text-base"
            aria-label="Links legais"
          >
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-emerald-200/70 hover:text-lime-400 transition"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
