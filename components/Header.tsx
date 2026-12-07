"use client";
import { useState } from "react";
import { CONTACT } from "@/app/site";

const links = [["Services", "#services"], ["Process", "#process"], ["Why me", "#why"], ["Contact", "#contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/5 bg-void/60 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-semibold tracking-tight">ANURAG<span className="text-ember">X</span>NOTHING</a>
        <ul className="hidden items-center gap-8 text-sm text-mute md:flex">
          {links.map(([l, h]) => <li key={h}><a className="transition hover:text-ink" href={h}>{l}</a></li>)}
          <li><a href={CONTACT} target="_blank" rel="noopener noreferrer" className="rounded-full bg-glow px-4 py-2 font-medium text-black transition hover:brightness-110">Message me</a></li>
        </ul>
        <button className="rounded-lg border border-white/10 px-3 py-2 text-sm md:hidden" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <ul id="mnav" className="flex flex-col gap-1 border-t border-white/5 px-5 pb-4 md:hidden">
          {links.map(([l, h]) => <li key={h}><a className="block py-3 text-lg" href={h} onClick={() => setOpen(false)}>{l}</a></li>)}
          <li><a href={CONTACT} target="_blank" rel="noopener noreferrer" className="mt-2 block rounded-full bg-glow py-3 text-center font-medium text-black">Message me on Telegram</a></li>
        </ul>
      )}
    </header>
  );
}
