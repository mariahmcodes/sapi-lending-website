"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu as MenuIcon, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Button from "@/components/ui/Button";
import SapiLogo from "@/components/branding/SapiLogo";
import { MenuItem } from "@/lib/types";

type Props = {
  menuItems: MenuItem[];
};

export default function Navbar({ menuItems }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  function navigate(path?: string) {
    if (!path) return;
    setTimeout(() => {
      setOpen(false);
      router.push(path);
    }, 120);
  }

  return (
    <>
      {/* ================= HEADER ================= */}
      {!open && (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="max-w-[1500px] mx-auto px-4 md:px-8">
            <div className="h-20 flex items-center justify-between">
              {/* LOGO */}
              <Link href="/" className="flex items-center gap-3">
                <SapiLogo size={52} color="#A3E635" />
                <span className="hidden sm:block text-2xl font-black text-emerald-700">
                  Sapi Lending
                </span>
              </Link>

              {/* ===== MENU DESKTOP (SÓ XL+) ===== */}
              <nav className="hidden xl:flex items-center gap-10">
                {menuItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.path || "/"}
                    className={`text-lg font-semibold transition-colors ${
                      pathname === item.path
                        ? "text-emerald-700"
                        : "text-neutral-800 hover:text-emerald-700"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* ===== CTA DESKTOP (SÓ XL+) ===== */}
              <div className="hidden xl:block">
                <Button href="/contato" className="px-6 py-3 text-base">
                  Fale com um especialista
                </Button>
              </div>

              {/* ===== SANDUÍCHE (TUDO < XL) ===== */}
              <button
                onClick={() => setOpen(true)}
                className="xl:hidden p-3 rounded-xl bg-gray-100"
                aria-label="Abrir menu"
              >
                <MenuIcon className="w-7 h-7" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* ================= MOBILE / TABLET MENU ================= */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] flex">
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 bg-black/50"
              onClick={() => setOpen(false)}
            />

            {/* PAINEL LATERAL */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="
                h-full
                w-[32%] min-w-[260px] max-w-[360px]
                bg-white
                shadow-2xl
                border-l border-gray-200
                flex flex-col
              "
            >
              {/* TOPO */}
              <div className="h-20 px-6 flex items-center justify-between bg-white border-b border-gray-200">
                <span className="text-lg font-bold text-emerald-700">
                  Menu
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200"
                  aria-label="Fechar menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* ITENS */}
              <nav className="flex-1 px-4 py-6 space-y-1 bg-white">
                {menuItems.map((item) => {
                  const active = pathname === item.path;

                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.path)}
                      className={`
                        w-full text-left
                        px-4 py-3
                        rounded-lg
                        text-[1.15rem]
                        font-semibold
                        transition-colors
                        ${
                          active
                            ? "bg-gray-200 text-emerald-700"
                            : "bg-white text-neutral-800 hover:bg-gray-100 active:bg-gray-200"
                        }
                      `}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              {/* CTA */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <Button
                  onClick={() => navigate("/contato")}
                  className="w-full py-4 text-base"
                >
                  Fale com um especialista
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
