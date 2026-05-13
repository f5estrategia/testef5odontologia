import Image from 'next/image';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line mt-20 pt-20 pb-10">
      <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <div className="mb-5">
            <Image
              src="/brand/logo-f5.png"
              alt="F5 Estratégia"
              width={140}
              height={40}
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="text-sm text-ink-2 leading-relaxed">
            Engenharia de crescimento para clínicas odontológicas premium. Estratégia,
            branding, performance e inteligência comercial — com método e dados.
          </p>
        </div>

        <FooterCol
          title="Empresa"
          links={[
            { label: 'Método', href: '#metodo' },
            { label: 'Cases', href: '#cases' },
            { label: 'Insights', href: '#insights' },
          ]}
        />
        <FooterCol
          title="Soluções"
          links={[
            { label: 'Posicionamento', href: '#metodo' },
            { label: 'Tecnologia', href: '#dashboard' },
            { label: 'Comercial', href: '#diferencial' },
          ]}
        />
        <FooterCol
          title="Contato"
          links={[
            { label: 'Diagnóstico estratégico', href: '#cta' },
            { label: 'LinkedIn', href: '#' },
            { label: 'Instagram', href: '#' },
          ]}
        />
      </div>

      <div className="wrap mt-16 pt-8 border-t border-line flex flex-col sm:flex-row gap-4 justify-between text-xs text-ink-3">
        <p>© {new Date().getFullYear()} F5 Estratégia. Todos os direitos reservados.</p>
        <p>Engenharia de crescimento odontológico.</p>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="font-display text-[11px] uppercase tracking-[0.2em] text-ink-3 mb-4">
        {title}
      </div>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-ink-2 hover:text-ink transition-colors"
              data-cursor="hover"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
