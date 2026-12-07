import { motion } from "motion/react";
import { Flower2, HeartHandshake, Layers, PackageCheck } from "lucide-react";

const DIFFERENTIALS = [
  {
    icon: Flower2,
    title: "Beleza nos detalhes",
    description:
      "Decorações pensadas para tornar cada comemoração especial.",
  },
  {
    icon: PackageCheck,
    title: "Praticidade",
    description: "Opções de locação e venda de kits.",
  },
  {
    icon: Layers,
    title: "Versatilidade",
    description: "Alternativas para diferentes tipos de celebração.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    description:
      "Contato direto para encontrar a opção ideal para sua festa.",
  },
];

export function DifferentialsSection() {
  return (
    <section className="border-y border-[#E8D8CA] bg-[#FFFFFF] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span>Nossos Diferenciais</span>
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl">
            Por que escolher a Márcia Decorações?
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-2xl border border-[#E8D8CA] bg-[#F5F0E8]/55 p-7 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(73,56,47,0.06)]"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8D8CA] bg-[#FFFFFF]">
                  <Icon
                    className="h-5 w-5 text-[#C5A46D]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#49382F]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#49382F]/80">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
