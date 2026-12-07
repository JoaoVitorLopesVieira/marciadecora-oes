import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl } from "../data/decorContent";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Decorações", href: "#decoracoes" },
  { label: "Estilos", href: "#estilos" },
  { label: "Kits", href: "#kits" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        mobileOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [mobileOpen]);

  const quoteUrl = getWhatsAppUrl(
    "Olá! Gostaria de solicitar um orçamento para minha festa com a Márcia Decorações."
  );

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? "border-b border-[#49382F]/10 bg-[#FFFFFF]/92 py-3 shadow-[0_4px_24px_rgba(73,56,47,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-[#F5F0E8]/85 py-3.5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 whitespace-nowrap font-serif text-base font-semibold tracking-[0.1em] text-[#49382F] transition-colors hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D] sm:text-xl sm:tracking-[0.14em]"
        >
          MÁRCIA DECORAÇÕES
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium tracking-wide text-[#49382F]/85 transition-colors hover:text-[#49382F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C5A46D] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#49382F] px-5 py-2.5 text-xs font-medium tracking-wider text-[#FFFFFF] uppercase transition-all duration-200 hover:bg-[#3A2C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:inline-flex"
          >
            Solicitar orçamento
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#49382F]/15 bg-[#FFFFFF]/80 text-[#49382F] transition-colors hover:border-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#49382F]/10 bg-[#FFFFFF] shadow-lg lg:hidden"
          >
            <div className="px-4 pb-6 pt-4 sm:px-6">
              <nav aria-label="Menu mobile" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#49382F] transition-colors hover:bg-[#F5F0E8] hover:text-[#C5A46D]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-4 border-t border-[#E8D8CA] pt-4 sm:hidden">
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#49382F] px-5 py-3 text-sm font-medium tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#3A2C24]"
                >
                  Solicitar orçamento
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
