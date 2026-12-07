import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Images, Maximize2, MessageCircle, X } from "lucide-react";
import {
  CategoryFilter,
  DECOR_CATEGORIES,
  DecorCategory,
  getWhatsAppUrl,
} from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "aniversarios", label: "Aniversários" },
  { id: "chas-infantil", label: "Infantil e Chás" },
  { id: "mesas-kits", label: "Mesas e Kits" },
];

export function DecorationsSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("todas");
  const [enlargedCategory, setEnlargedCategory] =
    useState<DecorCategory | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const visibleCategories =
    activeFilter === "todas"
      ? DECOR_CATEGORIES
      : DECOR_CATEGORIES.filter((cat) => cat.filterGroup === activeFilter);

  useEffect(() => {
    if (!enlargedCategory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEnlargedCategory(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enlargedCategory]);

  return (
    <section
      id="estilos"
      className="border-t border-[#E8D8CA] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span>Estilos de Celebração</span>
            </div>
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.65rem]">
              Encontre a inspiração para sua próxima comemoração.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#49382F]/75 sm:text-base">
              Explore os trabalhos reais da Márcia Decorações organizados por
              estilo e clique em cada categoria para ampliar a foto ou conversar
              pelo WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar categorias de decoração"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E8D8CA] bg-[#F5F0E8]/85 p-1.5"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? "bg-[#49382F] text-[#FFFFFF]"
                      : "text-[#49382F]/75 hover:bg-[#FFFFFF] hover:text-[#49382F]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => {
            const isContain = category.coverFit === "contain";
            const isSpecial = Boolean(category.isSpecialHighlight);
            const whatsappUrl = getWhatsAppUrl(category.whatsappMessage);

            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8D8CA] bg-[#F5F0E8]/55 shadow-[0_6px_24px_rgba(73,56,47,0.03)] transition-shadow duration-200 hover:shadow-[0_12px_32px_rgba(73,56,47,0.09)]"
              >
                <button
                  type="button"
                  onClick={() => setEnlargedCategory(category)}
                  aria-label={`Ampliar fotografia de ${category.title}`}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#F5F0E8] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C5A46D]"
                >
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.title}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      isContain
                        ? "object-contain p-2"
                        : "object-cover object-center"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/40 bg-[#49382F]/75 text-[#FFFFFF] opacity-90 backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#49382F] sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#49382F]">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#49382F]/80 sm:text-[0.9375rem]">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E8D8CA]/70 pt-5">
                    {isSpecial ? (
                      <div className="flex flex-col gap-2.5">
                        <button
                          type="button"
                          onClick={() => setEnlargedCategory(category)}
                          className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#49382F]/20 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#49382F] uppercase transition-all duration-200 hover:border-[#49382F] hover:bg-[#49382F] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                        >
                          <span>Ver decoração</span>
                          <Maximize2
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </button>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#49382F] px-3.5 py-2.5 text-center text-[11px] font-semibold leading-tight tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:text-xs"
                        >
                          <MessageCircle
                            className="h-4 w-4 shrink-0 text-[#C5A46D]"
                            aria-hidden="true"
                          />
                          <span>Quero uma decoração especial</span>
                        </a>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2.5">
                        <a
                          href="#decoracoes"
                          className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-[#49382F]/20 bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#49382F] uppercase transition-all duration-200 hover:border-[#49382F] hover:bg-[#49382F] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                        >
                          <span>Ver decorações</span>
                          <Images
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </a>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#49382F] px-3.5 py-2.5 text-center text-[11px] font-semibold leading-tight tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:text-xs"
                        >
                          <MessageCircle
                            className="h-4 w-4 shrink-0 text-[#C5A46D]"
                            aria-hidden="true"
                          />
                          <span>Solicitar pelo WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {enlargedCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={enlargedCategory.title}
          onClick={() => setEnlargedCategory(null)}
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-[#2D221C]/88 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#E8D8CA]/40 bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8D8CA] px-4 py-3 sm:px-6">
              <span className="font-serif text-base font-medium text-[#49382F] sm:text-lg">
                {enlargedCategory.title}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setEnlargedCategory(null)}
                aria-label="Fechar visualização"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#49382F] transition-colors hover:bg-[#F5F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#F5F0E8]/70 p-3 sm:p-6">
              <ResilientImage
                src={enlargedCategory.image}
                alt={enlargedCategory.imageAlt}
                fallbackTitle={enlargedCategory.title}
                priority
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#E8D8CA] bg-[#FFFFFF] px-4 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
              <p className="text-sm leading-relaxed text-[#49382F]/80">
                {enlargedCategory.description}
              </p>

              <a
                href={getWhatsAppUrl(enlargedCategory.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#49382F] px-5 py-2.5 text-center text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#3A2C24] sm:whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C5A46D]"
                  aria-hidden="true"
                />
                <span>
                  {enlargedCategory.isSpecialHighlight
                    ? "Quero uma decoração especial"
                    : "Quero esta decoração"}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
