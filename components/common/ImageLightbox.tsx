"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Award, X, ZoomIn } from "lucide-react";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  clickHint?: string;
  closeLabel?: string;
};

export function ImageLightbox({ src, alt, caption, clickHint, closeLabel = "Close" }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const modal =
    open && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              onClick={close}
              aria-label={closeLabel}
            />
            <div className="relative z-10 flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl">
              <button
                type="button"
                onClick={close}
                className="absolute end-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
                aria-label={closeLabel}
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
              <div className="relative h-[min(78vh,900px)] w-full bg-white p-4 sm:p-8 pt-14">
                <Image src={src} alt={alt} fill className="object-contain" sizes="100vw" priority />
              </div>
              {caption ? (
                <p className="border-t border-black/5 px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                  {caption}
                </p>
              ) : null}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative w-full cursor-zoom-in rounded-sm text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        aria-label={clickHint ?? alt}
      >
        <div className="relative aspect-[1.4/1] overflow-hidden rounded-sm border border-border bg-white p-4 shadow-xl">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
          <Image
            src={src}
            alt={alt}
            fill
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.02] sm:p-8"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="pointer-events-none absolute bottom-6 end-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-accent/20 sm:bottom-8 sm:end-8">
            <Award className="h-10 w-10 text-accent/20" aria-hidden />
          </div>
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors group-hover:bg-primary/25">
            <span className="flex items-center gap-2 rounded-sm bg-black/55 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              <ZoomIn className="h-4 w-4 shrink-0" aria-hidden />
              {clickHint ?? "View full size"}
            </span>
          </span>
        </div>
      </button>
      {modal}
    </>
  );
}
