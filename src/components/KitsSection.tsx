import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, IMAGES } from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

export function KitsSection() {
  const rentalUrl = getWhatsAppUrl(
    "Olá! Gostaria de consultar os kits disponíveis para locação na Márcia Decorações."
  );
  const purchaseUrl = getWhatsAppUrl(
    "Olá! Gostaria de consultar as opções de kits para venda na Márcia Decorações."
  );

  return (
    <section id="kits" className="border-t border-[#E8D8CA] bg-[#F5F0E8] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span>Locação e Venda de Kits</span>
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.65rem]">
            Tudo para deixar sua festa ainda mais especial.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E8D8CA] bg-[#FFFFFF]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8D8CA]/40">
              <ResilientImage
                src={IMAGES.kits}
                alt="Imagem ilustrativa de kit de decoração completo com painel e cilindros para locação"
                fallbackTitle="Locação de Kits"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="mb-3 h-px w-12 bg-[#C5A46D]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium tracking-wide text-[#49382F] uppercase">
                  Locação de Kits
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#49382F]/85">
                  Encontre opções de kits de decoração para montar uma
                  comemoração bonita e especial, com praticidade e charme.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={rentalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#49382F] px-5 py-3 text-center text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto sm:whitespace-nowrap sm:px-6"
                >
                  <span>Consultar kits disponíveis</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E8D8CA] bg-[#FFFFFF]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#E8D8CA]/40">
              <ResilientImage
                src={IMAGES.specialEvents}
                alt="Imagem ilustrativa de elementos decorativos e arranjos para celebrações personalizadas"
                fallbackTitle="Venda de Kits"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="mb-3 h-px w-12 bg-[#C5A46D]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium tracking-wide text-[#49382F] uppercase">
                  Venda de Kits
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#49382F]/85">
                  Conheça nossas opções de kits para deixar sua celebração do
                  jeitinho que você imaginou.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#49382F] bg-transparent px-5 py-3 text-center text-xs font-semibold tracking-wider text-[#49382F] uppercase transition-colors duration-200 hover:bg-[#49382F] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto sm:whitespace-nowrap sm:px-6"
                >
                  <span>Consultar pelo WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
