"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle mobile menu"
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-full border-b border-white/10 bg-slate-950/95 px-6 py-5 backdrop-blur-xl">
          <nav className="flex flex-col gap-4">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-3 flex flex-col gap-3">
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-white/10"
              >
                GitHub
              </a>

              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-blue-500 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-400"
              >
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}