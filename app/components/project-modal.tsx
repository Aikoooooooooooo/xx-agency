"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Project, ProjectMedia } from "@/app/data/content";

function renderMedia(media: ProjectMedia, title: string) {
  if (media.type === "video") {
    return (
      <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/60">
        <div className="relative aspect-[9/16] overflow-hidden bg-black">
          <video autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover">
            <source src={media.src} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/60">
      <div className="relative aspect-[9/16] overflow-hidden bg-black">
        <Image
          src={media.src}
          alt={media.alt || title}
          width={900}
          height={1400}
          className="h-full w-full object-cover"
          unoptimized
          loading="lazy"
          decoding="async"
          sizes="(max-width: 768px) 100vw, 360px"
        />
      </div>
    </div>
  );
}

export default function ProjectModal({ project, isVisible, onClose }: { project: Project; isVisible: boolean; onClose: () => void }) {
  const mediaItems = useMemo(() => (Array.isArray(project.media) ? project.media : [project.media]), [project.media]);
  const [activeIndex, setActiveIndex] = useState(0);

  const isMultiMedia = mediaItems.length > 1;

  return (
    <div className={`fixed inset-0 z-[60] flex items-center justify-center px-4 py-8 transition-all duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div
        onClick={(event) => event.stopPropagation()}
        className={`relative w-full max-w-5xl rounded-[2rem] border border-white/10 bg-[#111113] p-6 shadow-2xl transition-all duration-300 md:p-8 ${isVisible ? "translate-y-0 scale-100" : "translate-y-6 scale-95"}`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white/70 transition hover:bg-white/10 hover:text-white"
          aria-label="Fermer la fenêtre"
        >
          ×
        </button>

        <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <p className="text-[0.7rem] uppercase tracking-[0.35em] text-white/40">Project detail</p>
            <h3 className="text-3xl font-light">{project.title}</h3>
            <p className="text-white/70 leading-relaxed">{project.description}</p>
          </div>

          <div className="space-y-4">
            <div className="overflow-hidden rounded-[1.6rem] bg-transparent">
              <div className="relative overflow-hidden rounded-[1.2rem]">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                  {mediaItems.map((media, index) => (
                    <button
                      key={`${project.title}-${index}`}
                      type="button"
                      onClick={() => {
                        if (!isMultiMedia) return;
                        setActiveIndex((prev) => (prev + 1) % mediaItems.length);
                      }}
                      className="min-w-full text-left"
                      aria-label={`Voir le média ${index + 1}`}
                    >
                      {renderMedia(media, project.title)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isMultiMedia && (
              <div className="flex items-center justify-center gap-2">
                {mediaItems.map((_, index) => (
                  <button
                    key={`${project.title}-dot-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index ? "w-8 bg-white" : "w-2.5 bg-white/30"
                    }`}
                    aria-label={`Aller au slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
