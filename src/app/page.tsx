const links = [
  {
    label: "GitHub",
    href: "https://github.com/leocelsi-coder",
  },
  {
    label: "Email",
    href: "mailto:leocelsi@gmail.com",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-black text-zinc-50">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-24 sm:px-8">
        {/* Hero */}
        <section className="flex flex-col gap-4">
          <p className="font-mono text-sm tracking-widest text-zinc-500 uppercase">
            Hola, soy
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">
            Leo Cel
          </h1>
          <p className="text-xl text-zinc-400 sm:text-2xl">
            Desarrollador de Software
          </p>
        </section>

        {/* Sobre mí */}
        <section className="mt-16 border-t border-zinc-800 pt-10">
          <h2 className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Sobre mí
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-300">
            Construyo software con foco en calidad y simplicidad. Me gusta
            entender bien los problemas antes de resolverlos, y aprender
            herramientas nuevas en el camino.
          </p>
        </section>

        {/* Contacto */}
        <section className="mt-16 border-t border-zinc-800 pt-10">
          <h2 className="text-sm font-medium tracking-widest text-zinc-500 uppercase">
            Contacto
          </h2>
          <div className="mt-4 flex flex-wrap gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-2xl px-6 pb-8 sm:px-8">
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Leo Cel
        </p>
      </footer>
    </div>
  );
}
