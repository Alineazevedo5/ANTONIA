import Cabecalho from "../components/cabecalho";

export default function Contraste() {
  return (
    <main className="max-w-6xl mx-auto p-8 lg:p-10">
      <Cabecalho />

      <section className="rounded-3xl border border-slate-800/80 bg-slate-900/95 p-8 shadow-2xl shadow-slate-950/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-3">A Importância do Contraste na Web</h1>
            <p className="text-slate-300 text-lg leading-8">
              Um bom contraste torna a leitura mais fácil e ajuda usuários a encontrar informações sem esforço.
              Isso é essencial para acessibilidade, legibilidade e usabilidade.
            </p>
          </div>
          <span className="inline-flex rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
            Leitura rápida
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Legibilidade</p>
            <p className="mt-3 text-slate-300 leading-7">
              O contraste elevado ajuda a distinguir texto do fundo, mesmo em iluminação ruim.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Navegação</p>
            <p className="mt-3 text-slate-300 leading-7">
              Permitindo que botões e links se destaquem, você reduz erros e frustração.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Acessibilidade</p>
            <p className="mt-3 text-slate-300 leading-7">
              Pessoas com baixa visão ou daltonismo encontrarão seu conteúdo com mais facilidade.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8">
          <article className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 shadow-lg shadow-slate-950/20">
            <h2 className="text-3xl font-semibold text-slate-100">O que é contraste?</h2>
            <p className="mt-4 text-slate-300 leading-8">
              Contraste é a diferença entre cores usadas em texto, botões e fundos.
              Ele faz com que o conteúdo seja identificado de forma mais rápida e precisa.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 shadow-lg shadow-slate-950/20">
            <h2 className="text-3xl font-semibold text-slate-100">Impacto na navegação</h2>
            <p className="mt-4 text-slate-300 leading-8">
              Baixo contraste pode tornar botões e campos invisíveis, aumentando erros e frustração.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-800/80 bg-slate-950/90 p-6 shadow-lg shadow-slate-950/20">
            <h2 className="text-3xl font-semibold text-slate-100">Testes recomendados</h2>
            <p className="mt-4 text-slate-300 leading-8">
              Use ferramentas de análise de contraste e simulações de daltonismo para validar seu design.
            </p>
          </article>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-slate-700/60">
            <h3 className="text-2xl font-semibold text-white">Benefícios de um bom contraste</h3>
            <ul className="mt-4 list-disc pl-6 text-slate-300 space-y-3">
              <li>Leitura mais rápida e clara.</li>
              <li>Redução de erros de navegação.</li>
              <li>Melhor experiência para todos os usuários.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-slate-700/60">
            <h3 className="text-2xl font-semibold text-white">Recomendações práticas</h3>
            <ul className="mt-4 list-disc pl-6 text-slate-300 space-y-3">
              <li>Use contraste de pelo menos 4,5:1 para texto normal.</li>
              <li>Empregue bordas, sombras e espaçamento para destacar ações.</li>
              <li>Evite textos claros em fundos claros ou escuros demais.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-slate-800/80 p-6 text-slate-200 ring-1 ring-slate-700/70">
          <h2 className="text-2xl font-semibold text-white mb-3">Resumo</h2>
          <p className="leading-8">
            Contraste não é apenas estilo: é acessibilidade. Um bom contraste torna seu conteúdo mais claro, confiável e fácil de usar.
          </p>
        </div>
      </section>
    </main>
  );
}
