"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft, BookOpen } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background blobs decorativos */}
      <div
        aria-hidden
        className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />

      <motion.div
        className="relative z-10 max-w-2xl w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-2xl p-8 md:p-12 shadow-xl text-center">
          {/* Ícone principal */}
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            aria-hidden
          >
            <CheckCircle className="w-10 h-10 text-primary" />
          </motion.div>

          {/* Título */}
          <motion.h1
            className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Obrigado pelo contato!
          </motion.h1>

          {/* Texto */}
          <motion.div
            className="space-y-4 text-muted-foreground text-lg leading-relaxed mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p>
              Agradecemos o seu contato. Nossa equipe já recebeu suas informações
              e iniciará a pré-análise do seu crédito.
            </p>
            <p>
              Entraremos em contato em até{" "}
              <strong className="text-foreground font-semibold">
                24 horas úteis
              </strong>
              .
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            aria-hidden
            className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          />

          <motion.p
            className="text-muted-foreground mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Enquanto isso, que tal explorar mais?
          </motion.p>

          {/* Botões */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              href="/"
              size="lg"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <ArrowLeft aria-hidden className="w-4 h-4" />
              Página Inicial
            </Button>

            <Button
              href="/blog"
              size="lg"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              Explorar Blog
            </Button>
          </motion.div>
        </div>

        {/* Linha decorativa */}
        <motion.div
          aria-hidden
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-px bg-primary/30" />
            <span>Sua jornada financeira começa aqui</span>
            <div className="w-8 h-px bg-primary/30" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}