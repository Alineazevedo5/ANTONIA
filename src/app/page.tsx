import Cabecalho from "./components/cabecalho";
import Guia from "./components/Guia";
import Artigo from "./components/Artigo";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto p-8 lg:p-10">
      <Cabecalho />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/40 transition-transform duration-300 hover:-translate-y-1">
            <h2 className="text-3xl font-semibold text-slate-100">Bem-vindo ao projeto</h2>

            <p className="mt-4 text-slate-300 leading-8">
              Aqui você encontra conteúdo sobre contraste, daltonismo e boas práticas para criar interfaces mais inclusivas.
              Explore dicas visuais, exemplos práticos e um quiz interativo para fixar seu aprendizado.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Por que isso importa</p>
                <p className="mt-3 text-slate-300 leading-7">
                  Construa experiências que funcionam bem para usuários com diferentes tipos de visão.
                </p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-slate-700/60">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Como usar</p>
                <p className="mt-3 text-slate-300 leading-7">
                  Navegue pelas páginas, veja exemplos práticos e use o quiz para testar o conteúdo.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/40">
            <h3 className="text-2xl font-semibold text-slate-100">Artigos em destaque</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Artigo
                titulo="Contraste na Web"
                resumo="Entenda como contraste melhora legibilidade e usabilidade do seu site."
                link="/contraste"
              />

              <Artigo
                titulo="Daltonismo"
                resumo="Descubra como diferentes tipos de daltonismo afetam a percepção de cores."
                link="/daltonismo"
              />
            </div>
          </div>
        </section>

        <aside className="lg:col-span-1">
          <Guia />
        </aside>
      </div>
    </main>
  );
}