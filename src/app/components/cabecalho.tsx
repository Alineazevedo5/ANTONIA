export default function Cabecalho() {
  return (
    <header className="rounded-3xl bg-slate-900/90 p-8 text-center text-white shadow-2xl shadow-slate-950/40 ring-1 ring-slate-700/40 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">
        Projeto Educacional
      </p>

      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
        Cores e Contrastes na Web
      </h1>

      <p className="mx-auto mt-3 max-w-2xl text-base text-slate-300 sm:text-lg">
        Acessibilidade para pessoas com daltonismo e baixa visão, com dicas e
        exemplos que tornam seu site mais inclusivo.
      </p>
    </header>
  );
}