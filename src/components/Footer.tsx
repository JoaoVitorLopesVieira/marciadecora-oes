import { PHONE_DISPLAY, PHONE_TEL } from "../data/decorContent";

const QUICK_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Decorações", href: "#decoracoes" },
  { label: "Estilos", href: "#estilos" },
  { label: "Kits", href: "#kits" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E8D8CA] bg-[#49382F] text-[#F5F0E8]">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 sm:pb-16 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="inline-block font-serif text-xl font-semibold tracking-[0.14em] text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              MÁRCIA DECORAÇÕES
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#E8D8CA]/90">
              Transformando celebrações em momentos especiais.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
              Links rápidos
            </h3>
            <nav aria-label="Links do rodapé" className="mt-4 flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit py-0.5 text-sm text-[#F5F0E8]/85 transition-colors hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#C5A46D] uppercase">
              Atendimento
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#F5F0E8]/85">
              <p>
                Telefone:{" "}
                <a
                  href={PHONE_TEL}
                  className="tabular-nums underline decoration-[#C5A46D]/60 underline-offset-4 transition-colors hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>Localização: Arinos - MG</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E8]/15 pt-7 text-xs text-[#E8D8CA]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Márcia Decorações. Todos os direitos
            reservados.
          </p>
          <p>Arinos, Minas Gerais</p>
        </div>
      </div>
    </footer>
  );
}
