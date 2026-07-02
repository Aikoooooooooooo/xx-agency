import Link from "next/link";
import { services } from "@/app/data/content";

export default function WorkPage() {
  return (
    <main className="min-h-svh overflow-x-hidden bg-[#0B0B0D] text-white">
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-6 lg:px-10">
        <Link
          href="/#work"
          className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[0.64rem] uppercase tracking-[0.26em] text-white/70 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
        >
          Retour
        </Link>
        <p className="text-[0.62rem] uppercase tracking-[0.34em] text-white/45 sm:text-xs">XX Agency</p>
      </header>

      <section className="flex min-h-[112svh] items-end px-4 pb-24 pt-36 sm:px-8 sm:pb-32 sm:pt-44 lg:px-10 lg:pb-40">
        <div className="mx-auto w-full max-w-6xl text-right">
          <p className="text-[0.66rem] uppercase tracking-[0.34em] text-white/45 sm:text-xs sm:tracking-[0.44em]">
            Services
          </p>
          <h1
            className="ml-auto mt-8 max-w-4xl text-[clamp(2.7rem,9vw,7rem)] font-light leading-[0.95]"
            style={{ fontFamily: "var(--font-libre-baskerville)" }}
          >
            What we shape, one layer at a time.
          </h1>
        </div>
      </section>

      {services.map(([title, description], index) => (
        <section
          key={title}
          className="flex min-h-[118svh] items-center px-4 py-28 sm:px-8 sm:py-40 lg:px-10 lg:py-52"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 lg:flex-row lg:items-center lg:gap-24">
            <div className="flex-1 text-right">
              <p className="text-[0.62rem] uppercase tracking-[0.34em] text-white/40 sm:text-xs">
                Service 0{index + 1}
              </p>
              <h2
                className="ml-auto mt-7 max-w-xl text-[clamp(2rem,6vw,4.8rem)] font-light leading-[0.98]"
                style={{ fontFamily: "var(--font-libre-baskerville)" }}
              >
                {title}
              </h2>
              <p className="ml-auto mt-8 max-w-md text-sm leading-7 text-white/58 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex flex-1 justify-center lg:justify-end">
              <div className="relative aspect-[9/16] w-[min(68vw,20rem)] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:w-[min(42vw,24rem)]">
                <video autoPlay muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover opacity-45">
                  <source src="/background.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute inset-5 flex items-end justify-between border border-white/10 p-4 text-[0.58rem] uppercase tracking-[0.26em] text-white/45">
                  <span>XX</span>
                  <span>agency</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="contact" className="flex min-h-[116svh] items-end justify-center px-3 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="relative flex min-h-[76svh] w-full max-w-none items-stretch overflow-hidden rounded-[1.25rem] bg-[linear-gradient(135deg,#22040b_0%,#4d0815_45%,#7a0f22_100%)] p-3 shadow-[0_30px_100px_rgba(10,2,4,0.55)] sm:min-h-[82svh] sm:rounded-[2.5rem] sm:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.25),transparent_40%)]" />
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />
          <div className="relative flex w-full flex-col justify-between gap-12 rounded-[1rem] p-6 sm:rounded-[2rem] sm:p-10 lg:p-14">
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[0.66rem] uppercase tracking-[0.32em] text-white/70 sm:text-[0.7rem] sm:tracking-[0.4em]">
                  Contact
                </p>
                <h2
                  className="mt-6 text-[2.45rem] font-light leading-[1.02] text-white sm:mt-8 sm:text-5xl lg:text-7xl"
                  style={{ fontFamily: "var(--font-libre-baskerville)" }}
                >
                  Let&apos;s create something unforgettable.
                </h2>
              </div>

              <div className="w-full max-w-sm rounded-[1rem] border border-white/15 bg-black/10 px-5 py-5 backdrop-blur-sm sm:rounded-[1.5rem] sm:px-7 sm:py-8">
                <p className="text-xs uppercase tracking-[0.26em] text-white/70 sm:text-sm sm:tracking-[0.3em]">
                  Email
                </p>
                <a
                  href="mailto:xxagency@email.com"
                  className="mt-2 block break-words text-base font-medium text-white transition hover:text-white/80 sm:text-xl"
                >
                  xxagency@email.com
                </a>
                <p className="mt-6 text-sm text-white/70">Paris · Remote · Worldwide</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-white/70 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:pt-8">
              <p className="uppercase tracking-[0.24em] sm:tracking-[0.3em]">XX Agency</p>
              <p>Branding · Digital · Content</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
