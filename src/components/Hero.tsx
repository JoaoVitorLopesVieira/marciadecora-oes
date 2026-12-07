import { motion } from "motion/react";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, IMAGES } from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

export function Hero() {
  const heroWhatsAppUrl = getWhatsAppUrl(
    "Olá! Vi o site da Márcia Decorações e gostaria de solicitar um orçamento para minha comemoração."
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[88vh] items-center overflow-hidden pt-20 lg:min-h-[92vh]"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.hero}
          alt="Festa sofisticada decorada com mesa principal, arranjos florais brancos, painel em arco bege e balões dourados"
          priority
          fallbackTitle="Márcia Decorações"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2D221C]/85 via-[#2D221C]/62 to-[#2D221C]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2D221C]/70 via-transparent to-[#2D221C]/30"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-[#C5A46D]/35 sm:inset-6 lg:inset-8"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#E8D8CA] uppercase">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span>Arinos, Minas Gerais</span>
            <span aria-hidden="true">·</span>
            <span>Locação e Venda de Kits</span>
          </div>

          <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.12] tracking-tight text-[#FFFFFF]">
            Momentos especiais merecem decorações inesquecíveis.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F0E8]/92 sm:text-lg">
            Transformamos suas comemorações em experiências encantadoras.
            Encontre a decoração perfeita para celebrar os momentos mais
            importantes da sua vida.
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-lg bg-[#C5A46D] px-5 py-3.5 text-center text-sm font-semibold tracking-wide text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#B39159] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] sm:whitespace-nowrap sm:px-7"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Solicitar orçamento pelo WhatsApp</span>
            </a>

            <a
              href="#decoracoes"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#F5F0E8]/55 bg-[#2D221C]/35 px-5 py-3.5 text-center text-sm font-medium tracking-wide text-[#FFFFFF] backdrop-blur-sm transition-all duration-200 hover:border-[#C5A46D] hover:bg-[#2D221C]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:whitespace-nowrap sm:px-6"
            >
              <span>Conhecer nossas decorações</span>
              <ArrowDownRight className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
