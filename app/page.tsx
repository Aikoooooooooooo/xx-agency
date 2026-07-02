import Image from "next/image";
import AboutSection from "@/app/components/about-section";
import ContactSection from "@/app/components/contact-section";
import WorkSection from "@/app/components/work-section";

const team = [
  {
    name: "Maya Laurent",
    role: "DA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    name: "Noah Mercier",
    role: "Strategie",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Lina Moreau",
    role: "Social Media",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  },
  {
    name: "Hugo Renard",
    role: "Motion",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#0B0B0D] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-30 mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 bg-radial-gradient from-transparent via-transparent to-black opacity-60" />

      <header className="fixed left-0 top-3 z-50 flex w-full justify-center px-3 sm:top-8 sm:px-0">
        <nav className="flex max-w-full items-center gap-4 overflow-x-auto rounded-full border border-white/10 bg-black/45 px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.2em] text-white/75 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-md sm:gap-8 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.4em]">
          <a href="#about" className="whitespace-nowrap transition hover:text-white">About</a>
          <a href="#work" className="whitespace-nowrap transition hover:text-white">Work</a>
          <a href="#team" className="whitespace-nowrap transition hover:text-white">Equipe</a>
          <a href="#contact" className="whitespace-nowrap transition hover:text-white">Contact</a>
        </nav>
      </header>

      <section className="relative flex min-h-[104svh] items-center justify-center px-4 pb-24 pt-32 sm:min-h-[112svh] sm:px-6 sm:pb-28 sm:pt-36 lg:px-8">
        <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-35 sm:opacity-40">
          <source src="/background.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.72)_100%)]" />

        <div className="relative w-full max-w-5xl px-1 text-center sm:px-8">
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-2 py-12 sm:px-10 sm:py-20">
            <Image
              src="/xx-agency-logo-hero.png"
              alt="XX Agency"
              width={637}
              height={735}
              priority
              className="h-auto w-[min(68vw,18rem)] drop-shadow-[0_0_28px_rgba(255,255,255,0.35)] sm:w-[min(44vw,23rem)]"
            />

            <p className="mt-10 max-w-[18rem] text-[0.68rem] uppercase leading-6 tracking-[0.22em] text-white/45 sm:mt-12 sm:max-w-2xl sm:text-base sm:tracking-[0.3em]">
              Création · Stratégie · Digital Experiences
            </p>
          </div>
        </div>
      </section>


      <AboutSection />

      <WorkSection />

      <div aria-hidden className="h-28 sm:h-40 lg:h-56" />

      <section id="team" className="flex min-h-[116svh] px-5 py-28 sm:px-8 sm:py-36 lg:px-10 lg:py-44">
        <div className="flex w-full flex-col justify-end">
          <div className="mb-10 sm:mb-14">
            <p className="text-[0.66rem] uppercase tracking-[0.32em] text-white/45 sm:text-[0.72rem] sm:tracking-[0.45em]">Equipe</p>
          </div>

          <div className="grid w-full gap-10 sm:grid-cols-2 sm:gap-16 lg:flex lg:justify-between lg:gap-20">
            {team.map((member) => (
              <article key={member.name} className="group w-full max-w-[18rem] lg:max-w-[15.5rem]" tabIndex={0}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.5rem] border border-white/10 bg-white/5">
                  <Image
                    src={`${member.image}?auto=format&fit=crop&w=900&q=80`}
                    alt={`Portrait de ${member.name}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:blur-sm group-focus:scale-105 group-focus:blur-sm"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition duration-300 group-hover:opacity-100 group-focus:opacity-100">
                    <p className="text-sm font-medium uppercase tracking-[0.35em] text-white sm:text-base" style={{ fontFamily: "var(--font-libre-baskerville)" }}>
                      {member.role}
                    </p>
                  </div>
                </div>
                <h3 className="mt-6 text-base uppercase tracking-[0.18em] text-white/85 sm:text-lg" style={{ fontFamily: "var(--font-libre-baskerville)" }}>
                  {member.name}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div aria-hidden className="h-28 sm:h-40 lg:h-56" />

      <ContactSection />
    </main>
  );
}
