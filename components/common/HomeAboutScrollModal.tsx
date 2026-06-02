"use client";

import { useEffect, useRef, useState } from "react";
import { X, ExternalLink } from "lucide-react";
import Image from "next/image";

type Props = {
  /** Element in the Home page to observe (2nd section) */
  targetSectionId: string;
};

export function HomeAboutScrollModal({ targetSectionId }: Props) {
  const [open, setOpen] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    if (hasOpenedRef.current) return;
    if (typeof window === "undefined") return;

    const el = document.getElementById(targetSectionId);
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          hasOpenedRef.current = true;
          setOpen(true);
          // Trigger animation after slightly mounting
          setTimeout(() => setAnimateIn(true), 50);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [targetSectionId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(() => setOpen(false), 300); // Wait for exit animation
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close"
        className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      {/* Modal Container */}
      <div
        className={`relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-500 ease-out ${
          animateIn ? "scale-100 opacity-100 translate-y-0" : "scale-95 opacity-0 translate-y-8"
        }`}
      >
        {/* Close Button - Floating */}
        <button
          type="button"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-md transition-all hover:bg-black/40 hover:scale-110"
          onClick={handleClose}
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        {/* Content Wrapper */}
        <div className="flex flex-col md:flex-row h-full max-h-[90vh] md:max-h-[80vh]">
          {/* Image Section */}
          <div className="relative h-48 sm:h-64 w-full md:h-auto md:w-3/5 md:flex-shrink-0">
            <Image
              src="/images/gqs_industrial_ad.png"
              alt="GQS Industrial Equipment & Transport"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
              priority
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:bg-gradient-to-r" />
            
            {/* Overlay Text on Image */}
            <div className="absolute bottom-5 left-5 right-5 text-white md:bottom-8 md:left-8">
              <p className="mb-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[var(--color-accent-gold)]">
                Excellence in Action
              </p>
              <h3 className="text-xl font-black leading-tight sm:text-2xl md:text-3xl lg:text-4xl">
                Powering Industrial Progress in KSA
              </h3>
            </div>
          </div>

          {/* Action/Info Section */}
          <div className="flex flex-col justify-between bg-white p-5 sm:p-6 md:w-2/5 md:p-8 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div>
              <div className="mb-5 sm:mb-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-gray-400">
                  Gulf Quality Structure
                </p>
                <h4 className="mt-1.5 sm:mt-2 text-lg sm:text-xl font-black uppercase text-[var(--color-primary-navy)]">
                  Your Reliable Logistics Partner
                </h4>
                <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-gray-600">
                  We provide top-tier heavy transport, machinery rental, and comprehensive project logistics solutions across the Kingdom of Saudi Arabia and the UAE.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 transition-colors hover:bg-gray-50">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Contact</p>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs sm:text-sm font-bold text-[var(--color-primary-navy)]">+966 561811920</p>
                    <p className="text-xs sm:text-sm font-bold text-[var(--color-primary-navy)]">+971 544322076</p>
                    <p className="text-xs sm:text-sm font-medium text-[var(--color-primary-navy)]">trade@gqstransport.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col gap-2 sm:gap-3">
              <a
                href="/services"
                className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded-lg bg-[var(--color-primary-navy)] px-4 py-3 sm:px-6 sm:py-4 text-xs font-bold tracking-widest text-white transition-all hover:shadow-lg hover:shadow-[var(--color-primary-navy)]/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  EXPLORE SERVICES
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 z-0 h-full w-full translate-x-[-100%] bg-[var(--color-accent-gold)] transition-transform duration-300 ease-in-out group-hover:translate-x-0" />
              </a>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-lg border-2 border-gray-100 px-4 py-3 sm:px-6 sm:py-4 text-xs font-bold uppercase tracking-widest text-gray-500 transition-colors hover:border-gray-200 hover:bg-gray-50 hover:text-gray-900"
                onClick={handleClose}
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

