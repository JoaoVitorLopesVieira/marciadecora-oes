import { motion } from "motion/react";
import { PROCESS_STEPS } from "../data/decorContent";

export function ProcessSection() {
  return (
    <section className="bg-[#F5F0E8] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span>Como Funciona</span>
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.65rem]">
            É simples preparar uma comemoração especial.
          </h2>
        </div>

        <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px bg-[#C5A46D]/35 lg:block"
          />

          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col pt-1"
            >
              <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#C5A46D]/60 bg-[#FFFFFF] font-serif text-xl font-medium tabular-nums text-[#49382F]">
                {step.number}
              </div>
              <h3 className="font-serif text-xl font-medium text-[#49382F]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#49382F]/80">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
