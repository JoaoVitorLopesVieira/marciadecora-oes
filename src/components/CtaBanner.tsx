import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, IMAGES } from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

export function CtaBanner() {
  const ctaUrl = getWhatsAppUrl(
    "Olá! Gostaria de falar com a Márcia Decorações para tornar minha próxima festa inesquecível."
  );

  return (
    <section className="bg-[#E8D8CA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C5A46D]/40 bg-[#F5F0E8]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-16">
              <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
                <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
                <span>Atendimento Direto</span>
              </div>

              <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.75rem]">
                Vamos tornar sua próxima festa inesquecível?
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#49382F]/85 sm:text-lg">
                Entre em contato com a Márcia Decorações e descubra as opções
                disponíveis para sua comemoração.
              </p>

              <div className="mt-8">
                <a
                  href={ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-[#49382F] px-6 py-4 text-center text-sm font-semibold tracking-wider text-[#FFFFFF] uppercase shadow-sm transition-all duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto sm:whitespace-nowrap sm:px-8"
                >
                  <MessageCircle
                    className="h-5 w-5 shrink-0 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                  <span>FALAR PELO WHATSAPP</span>
                </a>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden bg-[#E8D8CA]/50 lg:col-span-5">
              <ResilientImage
                src={IMAGES.about}
                alt="Arranjo floral elegante com rosas brancas e detalhes dourados em mesa comemorativa"
                fallbackTitle="Márcia Decorações"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#49382F]/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F5F0E8]/35 lg:via-transparent"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
