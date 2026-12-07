import { motion } from "motion/react";
import {
  ExternalLink,
  MapPin,
  MessageCircle,
  Package,
  Phone,
} from "lucide-react";
import {
  getWhatsAppUrl,
  GOOGLE_MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/decorContent";

export function ContactSection() {
  const contactWhatsAppUrl = getWhatsAppUrl(
    "Olá! Gostaria de falar com a Márcia Decorações sobre locação ou venda de kits de decoração em Arinos."
  );

  return (
    <section id="contato" className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span>Contato e Localização</span>
            </div>

            <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl">
              Márcia Decorações
            </h2>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#49382F]/80">
              Atendimento direto pelo WhatsApp ou telefone para consultar
              disponibilidade, modelos de kits e detalhes para a sua festa em
              Arinos e região.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <a
                href={contactWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#49382F] px-6 py-3 text-center text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C5A46D]"
                  aria-hidden="true"
                />
                <span>Conversar pelo WhatsApp</span>
              </a>

              <a
                href={PHONE_TEL}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#49382F]/25 bg-[#F5F0E8]/60 px-6 py-3 text-center text-sm font-medium text-[#49382F] transition-colors duration-200 hover:border-[#49382F] hover:bg-[#F5F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>Ligar {PHONE_DISPLAY}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#E8D8CA] bg-[#F5F0E8]/75 p-7 sm:p-9 lg:col-span-6"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8CA] bg-[#FFFFFF]">
                  <MapPin
                    className="h-5 w-5 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="block text-xs font-medium tracking-wider text-[#49382F]/65 uppercase">
                    Endereço
                  </span>
                  <p className="mt-1 text-base font-medium text-[#49382F]">
                    Rua 01, Arinos - MG, CEP 38680-000
                  </p>
                  <p className="mt-0.5 text-sm text-[#49382F]/75">
                    Localização: Arinos, Minas Gerais
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#E8D8CA]" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8CA] bg-[#FFFFFF]">
                  <Phone
                    className="h-5 w-5 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="block text-xs font-medium tracking-wider text-[#49382F]/65 uppercase">
                    Telefone e WhatsApp
                  </span>
                  <p className="mt-1 text-base font-medium tabular-nums text-[#49382F]">
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#E8D8CA]" aria-hidden="true" />

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E8D8CA] bg-[#FFFFFF]">
                  <Package
                    className="h-5 w-5 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="block text-xs font-medium tracking-wider text-[#49382F]/65 uppercase">
                    Atividade
                  </span>
                  <p className="mt-1 text-base font-medium text-[#49382F]">
                    Locação e venda de kits de decoração
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E8D8CA] pt-6">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#49382F] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <span>Abrir localização no Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
