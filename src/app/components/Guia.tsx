"use client";

import Link from "next/link";
import { useState } from "react";

const items = [
  {
    title: "Contraste",
    href: "/contraste",
    description: "Explicações, recomendações e exemplos para melhorar contraste.",
  },
  {
    title: "Daltonismo",
    href: "/daltonismo",
    description: "Tipos de daltonismo e como isso afeta a percepção de cores.",
  },
  {
    title: "Boas práticas",
    href: "/boaspraticas",
    description: "Dicas práticas para tornar seu site mais acessível.",
  },
];

export default function Guia() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <aside className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-4 shadow-lg shadow-slate-950/40">
      <h3 className="text-lg font-bold mb-4 text-white">Guia do site</h3>

      <div className="divide-y divide-slate-800/60">
        {items.map((it, i) => (
          <div key={it.title} className="py-3">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left flex items-center justify-between text-slate-100 hover:text-white"
            >
              <span className="font-medium">{it.title}</span>
              <span className="text-sm text-slate-400">{openIndex === i ? "—" : "+"}</span>
            </button>

            {openIndex === i && (
              <div className="mt-3 space-y-2 text-sm text-slate-300">
                <p>{it.description}</p>
                <Link href={it.href} className="text-sky-400 hover:text-sky-300 underline">
                  Ir para {it.title}
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 text-sm text-slate-400">
        <p>Use o menu para explorar o conteúdo. A aba abre explicações rápidas.</p>
      </div>
    </aside>
  );
}
