"use client";

import { useState } from "react";
import Cabecalho from "../components/cabecalho";

const dicas = [
  {
    titulo: "Cores + texto",
    conteudo: "Combine cores com legendas, bordas e ícones para não depender apenas do tom.",
  },
  {
    titulo: "Contraste alto",
    conteudo: "Use textos escuros em fundos claros ou claros em fundos escuros para fácil leitura.",
  },
  {
    titulo: "Testes reais",
    conteudo: "Verifique seu site com simuladores de daltonismo e pessoas reais sempre que possível.",
  },
];

export default function BoasPraticas() {
  const [ativa, setAtiva] = useState(0);

  return (
    <main className="max-w-6xl mx-auto p-8 lg:p-10">
      <Cabecalho />

      <section className="rounded-3xl border border-slate-800/80 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">Boas Práticas na Web</h1>
            <p className="mt-4 text-slate-300 leading-8">
              Pequenas escolhas de design podem tornar seu site muito mais inclusivo e agradável de usar.
            </p>
          </div>
          <span className="inline-flex rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950">
            Dicas úteis
          </span>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 transition hover:-translate-y-1">
            <h2 className="text-2xl font-semibold text-white">Legendas claras</h2>
            <p className="mt-3 text-slate-300 leading-7">
              Adicione texto e ícones para explicar cores e estados visuais.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 transition hover:-translate-y-1">
            <h2 className="text-2xl font-semibold text-white">Botões acessíveis</h2>
            <p className="mt-3 text-slate-300 leading-7">
              Destaque ações com contraste, formas e espaçamento para toques confortáveis.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 transition hover:-translate-y-1">
            <h2 className="text-2xl font-semibold text-white">Textos legíveis</h2>
            <p className="mt-3 text-slate-300 leading-7">
              Prefira fontes maiores e espaçamento amplo para facilitar a leitura.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
          <h2 className="text-3xl font-semibold text-white">Selecione uma dica</h2>
          <div className="mt-5 grid gap-3">
            {dicas.map((dica, index) => (
              <button
                key={dica.titulo}
                onClick={() => setAtiva(index)}
                className={`rounded-3xl border px-5 py-4 text-left transition ${
                  ativa === index
                    ? "border-sky-400 bg-slate-900 text-white"
                    : "border-slate-800 bg-slate-950/90 text-slate-300 hover:border-slate-700"
                }`}
              >
                <h3 className="text-xl font-semibold">{dica.titulo}</h3>
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-3xl bg-slate-900/95 p-6 ring-1 ring-slate-700">
            <p className="text-slate-300 leading-8">{dicas[ativa].conteudo}</p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-slate-800/80 p-6 text-slate-200 ring-1 ring-slate-700/70">
          <h2 className="text-2xl font-semibold text-white mb-3">Checklist rápido</h2>
          <ul className="list-disc pl-6 text-slate-300 space-y-3">
            <li>Não dependa apenas das cores para sinalizar informação.</li>
            <li>Adicione descrições em imagens e elementos visuais.</li>
            <li>Teste contraste e usabilidade em diferentes telas.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
