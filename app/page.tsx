"use client";

import { useEffect, useState } from "react";
import ProjectModal from "@/app/components/project-modal";
import { projects, services, type Project } from "@/app/data/content";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsVisible(true);
  };

  const closeModal = () => {
    setIsVisible(false);
    window.setTimeout(() => setSelectedProject(null), 180);
  };

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <main className="overflow-x-hidden bg-[#0B0B0D] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-30 mix-blend-overlay" />
      <div className="pointer-events-none fixed inset-0 bg-radial-gradient from-transparent via-transparent to-black opacity-60" />

      <header className="fixed left-0 top-3 z-50 flex w-full justify-center px-3 sm:top-8 sm:px-0">
        <nav className="flex flex-wrap justify-center gap-3 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-[0.6rem] uppercase tracking-[0.25em] text-white/70 backdrop-blur-md sm:gap-8 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.4em]">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#work" className="transition hover:text-white">Work</a>
          <a href="#services" className="transition hover:text-white">Services</a>
          <a href="#contact" className="transition hover:text-white">Contact</a>
        </nav>
      </header>

      <section className="relative flex min-h-[100svh] items-center justify-center px-4 sm:px-6 lg:px-8">
        <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover opacity-40">
          <source src="/background.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.72)_100%)]" />

        <div className="relative w-full max-w-5xl px-2 text-center sm:px-8">
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-2 py-8 sm:px-10 sm:py-14">
            <p className="mb-4 text-[0.72rem] uppercase tracking-[0.45em] text-white/60">XX Agency</p>
            <h1 className="text-[clamp(3.5rem,16vw,8rem)] leading-none font-semibold tracking-[-0.05em] text-white">
              XX
            </h1>

            <h2 className="mt-3 text-[clamp(0.95rem,2vw,1.2rem)] uppercase tracking-[0.45em] text-white/70">
              Agency
            </h2>

            <p className="mt-6 max-w-2xl text-[0.72rem] uppercase tracking-[0.3em] text-white/40 sm:mt-8 sm:text-base">
              Création · Stratégie · Digital Experiences
            </p>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 py-10 sm:py-12">
        <div className="flex w-max animate-[marquee_25s_linear_infinite] gap-12 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.04)_50%,transparent_100%)] px-4 text-[0.72rem] tracking-[0.8em] text-white/30 sm:gap-20 sm:px-6 sm:text-sm sm:tracking-[1em]">
          <span>BRANDING — STRATEGY — DESIGN — CONTENT</span>
          <span>BRANDING — STRATEGY — DESIGN — CONTENT</span>
          <span>BRANDING — STRATEGY — DESIGN — CONTENT</span>
        </div>
      </div>

      <section id="about" className="flex min-h-[80svh] items-center px-4 py-20 sm:min-h-screen sm:px-8 sm:py-24 lg:px-10">
        <div className="max-w-3xl animate-fadeUp">
          <p className="text-[0.7rem] uppercase tracking-[0.45em] text-white/50">About</p>
          <p className="mt-5 text-xl leading-tight text-white/70 sm:text-2xl lg:text-3xl">
            Nous sommes une agence de communication spécialisée dans la conception d&apos;identités numériques audacieuses et d&apos;expériences de marque immersives
            <span className="text-white"> bold digital identities </span>
            and immersive brand experiences.
          </p>
        </div>
      </section>

      {/* WORK (editorial grid) */}
      <section id="work" className="px-4 py-24 sm:px-8 lg:px-10 lg:py-40">
        <h2 className="mb-10 text-center text-[0.72rem] tracking-[0.5em] text-white/80 sm:mb-20 sm:text-sm">
          SELECTED WORK
        </h2>

        <div className="grid grid-cols-1 gap-3 sm:gap-2 md:grid-cols-2">
          {projects.map((item, i) => (
            <button
              key={`${item.title}-${i}`}
              type="button"
              onClick={() => openModal(item)}
              className="group relative h-[52vh] min-h-[320px] w-full overflow-hidden text-left touch-manipulation sm:h-[70vh]"
            >
              <div
                className="absolute inset-0 scale-110 bg-cover bg-center transition duration-1000 group-hover:scale-100"
                style={{ backgroundImage: `url(${item.img})` }}
              />

              <div className="absolute inset-0 bg-black/50 transition group-hover:bg-black/20" />

              <div className="absolute bottom-10 left-10">
                <h3 className="text-2xl font-light tracking-wide">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="services" className="px-4 py-24 sm:px-8 lg:px-10 lg:py-40">
        <div className="mx-auto max-w-4xl space-y-10 sm:space-y-16">
          {services.map(([title, desc], i) => (
            <div key={`${title}-${i}`} className="border-b border-white/10 pb-8 sm:pb-10">
              <h3 className="text-xl text-white/90 transition duration-300 hover:scale-[1.03] hover:text-white sm:text-2xl">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65 transition duration-300 hover:scale-[1.01] hover:text-white/85 sm:text-base">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT (final cinematic frame) */}
      <section id="contact" className="flex items-end justify-center px-3 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="relative flex min-h-[82svh] w-full max-w-none items-stretch overflow-hidden rounded-[1.5rem] bg-[linear-gradient(135deg,#22040b_0%,#4d0815_45%,#7a0f22_100%)] p-3 shadow-[0_30px_100px_rgba(10,2,4,0.55)] sm:min-h-[78svh] sm:rounded-[2.5rem] sm:p-7 lg:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.25),transparent_40%)]" />
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
          <div className="relative flex w-full flex-col justify-between gap-8 rounded-[1.25rem] p-5 sm:rounded-[2rem] sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[0.7rem] uppercase tracking-[0.4em] text-white/70">Contact</p>
                <h2 className="mt-4 text-3xl font-light leading-tight text-white sm:text-5xl lg:text-7xl" style={{ fontFamily: "var(--font-libre-baskerville)" }}>
                  Let&apos;s create something unforgettable.
                </h2>
              </div>

              <div className="w-full max-w-sm rounded-[1.25rem] border border-white/15 bg-black/10 px-5 py-5 backdrop-blur-sm sm:rounded-[1.5rem] sm:px-6 sm:py-6">
                <p className="text-sm uppercase tracking-[0.3em] text-white/70">Email</p>
                <a
                  href="mailto:xxagency@email.com"
                  className="mt-2 block text-lg font-medium text-white transition hover:text-white/80 sm:text-xl"
                >
                  xxagency@email.com
                </a>
                <p className="mt-6 text-sm text-white/70">Paris · Remote · Worldwide</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <p className="uppercase tracking-[0.3em]">XX Agency</p>
              <p>Branding · Digital · Content</p>
            </div>
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} isVisible={isVisible} onClose={closeModal} />
      )}
    </main>
  );
}