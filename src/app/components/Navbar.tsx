"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <nav
      className={`bg-slate-950/95 border-b border-slate-800/80 text-white transition-all duration-300 backdrop-blur-xl md:h-screen md:border-b-0 md:border-r md:rounded-r-3xl ${
        collapsed ? "md:w-24 w-full" : "md:w-80 w-full"
      }`}
      aria-label="Menu principal"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 p-4 md:flex-col md:items-start md:justify-start md:space-y-6">
        <div className="flex items-center gap-3 md:flex-col md:items-start">
          <span className="text-2xl md:text-3xl">🛡️</span>
          <div className={`${collapsed ? "hidden" : "block"}`}>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Navegação</p>
            <h2 className="text-lg font-semibold text-white">Acessibilidade</h2>
          </div>
        </div>

        <button
          onClick={() => setCollapsed((s) => !s)}
          aria-expanded={!collapsed}
          className="rounded-full border border-slate-700 bg-slate-900/95 p-2 text-slate-200 transition hover:bg-slate-800"
        >
          {collapsed ? "➡" : "⬅"}
        </button>
      </div>

      <ul className="flex flex-row gap-2 overflow-x-auto p-3 md:flex-col md:gap-3 md:overflow-visible">
        <li>
          <Link href="/" className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-200 transition hover:bg-slate-800/90 md:px-4">
            <span className="text-xl">🏠</span>
            <span className={`${collapsed ? "hidden" : "block"}`}>Início</span>
          </Link>
        </li>

        <li>
          <Link href="/contraste" className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-200 transition hover:bg-slate-800/90 md:px-4">
            <span className="text-xl">🎨</span>
            <span className={`${collapsed ? "hidden" : "block"}`}>Contraste</span>
          </Link>
        </li>

        <li>
          <Link href="/daltonismo" className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-200 transition hover:bg-slate-800/90 md:px-4">
            <span className="text-xl">👁️</span>
            <span className={`${collapsed ? "hidden" : "block"}`}>Daltonismo</span>
          </Link>
        </li>

        <li>
          <Link href="/quiz" className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-200 transition hover:bg-slate-800/90 md:px-4">
            <span className="text-xl">🧠</span>
            <span className={`${collapsed ? "hidden" : "block"}`}>Quiz Daltonismo</span>
          </Link>
        </li>

        <li>
          <Link href="/boaspraticas" className="group flex items-center gap-3 rounded-2xl px-3 py-2 text-slate-200 transition hover:bg-slate-800/90 md:px-4">
            <span className="text-xl">✅</span>
            <span className={`${collapsed ? "hidden" : "block"}`}>Boas práticas</span>
          </Link>
        </li>

      </ul>
    </nav>
  );
}