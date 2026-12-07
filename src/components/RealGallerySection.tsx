import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from "lucide-react";
import {
  getWhatsAppUrl,
  REAL_GALLERY_ITEMS,
  RealGalleryCategory,
} from "../data/decorContent";
import { ResilientImage } from "./ResilientImage";

const GALLERY_FILTERS: { id: RealGalleryCategory; label: string }[] = [
  { id: "todas", label: `Todas (${REAL_GALLERY_ITEMS.length})` },
  { id: "elegantes", label: "Decorações elegantes" },
  { id: "infantis", label: "Festas infantis" },
  { id: "especiais", label: "Celebrações especiais" },
];

const CATEGORY_SUMMARIES: {
  id: Exclude<RealGalleryCategory, "todas">;
  title: string;
  highlights: string;
}[] = [
  {
    id: "elegantes",
    title: "Decorações elegantes",
    highlights:
      "Mesas decorativas · Decorações florais · Aniversários sofisticados · Composições em branco, dourado e rosa",
  },
  {
    id: "infantis",
    title: "Festas infantis",
    highlights:
      "Decorações temáticas · Personagens infantis · Festas coloridas · Aniversários personalizados",
  },
  {
    id: "especiais",
    title: "Celebrações especiais",
    highlights:
      "Chá de bebê · Chá revelação · Eventos comemorativos · Decorações especiais",
  },
];

export function RealGallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<RealGalleryCategory>("todas");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeCategory === "todas"
      ? REAL_GALLERY_ITEMS
      : REAL_GALLERY_ITEMS.filter((item) =>
          item.categories.includes(activeCategory)
        );

  const selectedItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length === 0) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, handlePrev, handleNext]);

  const ctaWhatsAppUrl = getWhatsAppUrl(
    "Olá! Vi as fotos dos trabalhos da Márcia Decorações no site e gostaria de consultar as opções disponíveis para minha comemoração."
  );

  return (
    <section
      id="decoracoes"
      className="border-t border-[#E8D8CA] bg-[#F5F0E8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span>Nossas Decorações</span>
            </div>
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#49382F] sm:text-4xl lg:text-[2.75rem]">
              Cada festa tem sua magia. Cada detalhe faz a diferença.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#49382F]/80 sm:text-lg">
              Confira algumas inspirações e conheça os estilos de decoração que
              podem transformar sua comemoração.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar trabalhos realizados por estilo"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E8D8CA] bg-[#FFFFFF]/90 p-1.5"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(filter.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? "bg-[#49382F] text-[#FFFFFF]"
                      : "text-[#49382F]/75 hover:bg-[#F5F0E8] hover:text-[#49382F]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 border-y border-[#E8D8CA] py-6 md:grid-cols-3">
          {CATEGORY_SUMMARIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(isSelected ? "todas" : cat.id);
                  setLightboxIndex(null);
                }}
                className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
              >
                <span
                  className={`font-serif text-lg font-medium transition-colors ${
                    isSelected
                      ? "text-[#C5A46D]"
                      : "text-[#49382F] group-hover:text-[#C5A46D]"
                  }`}
                >
                  {cat.title}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#49382F]/75 sm:text-[13px]">
                  {cat.highlights}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: Math.min(idx * 0.04, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-[#E8D8CA] bg-[#FFFFFF] p-3 shadow-[0_6px_24px_rgba(73,56,47,0.04)] transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(73,56,47,0.09)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Ampliar fotografia: ${item.caption}`}
                className="group relative block w-full overflow-hidden rounded-xl bg-[#F5F0E8] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.caption}
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/40 bg-[#49382F]/75 text-[#FFFFFF] opacity-90 backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-[#49382F] sm:opacity-0 sm:group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <figcaption className="px-2 pt-3.5 pb-1">
                <span className="block text-[11px] font-medium tracking-[0.12em] text-[#C5A46D] uppercase">
                  {item.categoryLabel}
                </span>
                <p className="mt-1 font-serif text-base font-medium leading-snug text-[#49382F] sm:text-lg">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-2xl border border-[#C5A46D]/45 bg-[#FFFFFF] p-8 text-center sm:p-12"
        >
          <div className="mx-auto max-w-2xl">
            <div className="mb-3 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.2em] text-[#C5A46D] uppercase">
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
              <span>Atendimento Personalizado</span>
              <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-2xl font-medium text-[#49382F] sm:text-3xl">
              Já imaginou sua festa assim?
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[#49382F]/80">
              Entre em contato com a Márcia Decorações e consulte as opções
              disponíveis para sua comemoração.
            </p>
            <div className="mt-7">
              <a
                href={ctaWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#49382F] px-6 py-3.5 text-center text-sm font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto sm:whitespace-nowrap sm:px-8"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C5A46D]"
                  aria-hidden="true"
                />
                <span>QUERO MINHA DECORAÇÃO</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {selectedItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-[#2D221C]/88 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E8D8CA]/40 bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8D8CA] px-4 py-3 sm:px-6">
              <span className="text-xs font-medium tracking-wider text-[#49382F]/70 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredItems.length).padStart(2, "0")}
                <span className="mx-2 text-[#C5A46D]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#49382F]">{selectedItem.categoryLabel}</span>
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#49382F] transition-colors hover:bg-[#F5F0E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#F5F0E8]/70 p-3 sm:p-6">
              <ResilientImage
                src={selectedItem.src}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.caption}
                priority
                className="max-h-[62vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D8CA] bg-[#FFFFFF]/92 text-[#49382F] shadow-md transition-colors hover:border-[#C5A46D] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8D8CA] bg-[#FFFFFF]/92 text-[#49382F] shadow-md transition-colors hover:border-[#C5A46D] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-[#E8D8CA] bg-[#FFFFFF] px-4 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
              <p className="font-serif text-lg font-medium text-[#49382F] sm:text-xl">
                {selectedItem.caption}
              </p>

              <a
                href={getWhatsAppUrl(selectedItem.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#49382F] px-5 py-2.5 text-center text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#3A2C24] sm:w-auto sm:whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#C5A46D]"
                  aria-hidden="true"
                />
                <span>Quero minha decoração</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
