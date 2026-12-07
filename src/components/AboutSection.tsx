import { motion } from "motion/react";
import { IMAGES } from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

export function AboutSection() {
  return (
    <section id="sobre" className="bg-[#FFFFFF] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span>Sobre a Márcia Decorações</span>
            </div>

            <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.65rem]">
              Cada detalhe faz parte de uma grande celebração.
            </h2>

            <div
              aria-hidden="true"
              className="my-7 h-px w-20 bg-[#C5A46D]/60"
            />

            <p className="text-base leading-relaxed text-[#49382F]/85 sm:text-[1.0625rem]">
              A Márcia Decorações trabalha para tornar momentos especiais ainda
              mais bonitos e inesquecíveis. Com opções de locação e venda de
              kits de decoração, oferecemos praticidade e beleza para quem
              deseja celebrar com carinho e personalidade.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E8D8CA] pt-6 text-sm text-[#49382F]/75">
              <span>Arinos, Minas Gerais</span>
              <span aria-hidden="true" className="text-[#C5A46D]">
                ·
              </span>
              <span>Locação de kits</span>
              <span aria-hidden="true" className="text-[#C5A46D]">
                ·
              </span>
              <span>Venda de kits</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative h-full overflow-hidden rounded-2xl border border-[#E8D8CA] bg-[#F5F0E8] p-3 sm:p-4">
              <div className="aspect-[3/4] h-full w-full overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[460px]">
                <ResilientImage
                  src={IMAGES.about}
                  alt="Mesa de celebração decorada com flores claras, linho marfim, castiçais e suporte dourado"
                  fallbackTitle="Decoração com Carinho"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
