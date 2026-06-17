"use client";

import { useState } from "react";
import Cabecalho from "../components/cabecalho";

const tipos = [
  {
    nome: "Protanopia",
    descricao:
      "Dificuldade de distinguir vermelho e verde. É o tipo mais comum de daltonismo.",
    exemplo: "Vermelho e verde aparecem mais apagados ou indistintos.",
  },
  {
    nome: "Deuteranopia",
    descricao:
      "Semelhante à protanopia, mas mais focada na percepção do verde.",
    exemplo: "Algumas tonalidades ficam parecidas demais, como verde e marrom.",
  },
  {
    nome: "Tritanopia",
    descricao:
      "Afeta a distinção entre azul e amarelo. É raro, mas importante de conhecer.",
    exemplo: "Azul escuro e roxo podem parecer muito similares.",
  },
];

export default function Daltonismo() {
  const [ativo, setAtivo] = useState(0);

  return (
    <main className="max-w-6xl mx-auto p-8 lg:p-10">
      <Cabecalho />

      <section className="rounded-3xl border border-slate-800/80 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">O que é Daltonismo?</h1>
            <p className="mt-4 text-slate-300 leading-8">
              Daltonismo é uma alteração na percepção de cores. Pessoas com essa condição
              não enxergam todas as cores da mesma forma, por isso não se deve confiar apenas nas cores para indicar estados.
            </p>
          </div>
          <span className="inline-flex rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
            Tipos de daltonismo
          </span>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {tipos.map((tipo, index) => (
            <button
              key={tipo.nome}
              onClick={() => setAtivo(index)}
              className={`rounded-3xl border px-5 py-6 text-left transition hover:-translate-y-1 ${
                ativo === index
                  ? "border-sky-400 bg-slate-950 text-white"
                  : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
              }`}
            >
              <h2 className="text-2xl font-semibold">{tipo.nome}</h2>
              <p className="mt-3 text-slate-400">{tipo.exemplo}</p>
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6">
          <h2 className="text-3xl font-semibold text-white">Descrição do tipo</h2>
          <p className="mt-4 text-slate-300 leading-8">{tipos[ativo].descricao}</p>
        </div>
      </section>

      <section className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
        <h2 className="text-3xl font-semibold text-white">Como tornar o site mais amigável</h2>
        <p className="mt-4 text-slate-300 leading-8">
          Evite depender apenas da cor para transmitir informação. Use texto, ícones e padrões para mostrar significado.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
            <h3 className="text-xl font-semibold text-white">Use rótulos claros</h3>
            <p className="mt-3 text-slate-300 leading-7">
              Ícones e textos ajudam quem não distingue cores semelhantes a entender o conteúdo.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
            <h3 className="text-xl font-semibold text-white">Adicione padrões</h3>
            <p className="mt-3 text-slate-300 leading-7">
              Use formas e texturas para tornar a interface compreensível sem depender apenas das cores.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-800/80 p-6 text-slate-200 ring-1 ring-slate-700/70">
          <h3 className="text-2xl font-semibold text-white mb-3">Exemplo prático</h3>
          <p className="leading-8">
            Em formulários, associe cores com legendas e ícones. Em gráficos, adicione rótulos e padrão de preenchimento.
          </p>
        </div>
      </section>
    </main>
  );
}
