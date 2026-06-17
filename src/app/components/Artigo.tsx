import Link from "next/link";

type ArtigoProps = {
  titulo: string;
  resumo: string;
  link: string;
};

export default function Artigo({
  titulo,
  resumo,
  link,
}: ArtigoProps) {
  return (
    <article className="rounded-3xl border border-slate-800/80 bg-slate-900/90 p-6 text-slate-100 shadow-lg shadow-slate-950/40 transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-200">
      <h2 className="text-2xl font-semibold mb-3 text-white">
        {titulo}
      </h2>

      <p className="text-slate-300 mb-6">
        {resumo}
      </p>

      <Link
        href={link}
        className="inline-block bg-sky-500 text-slate-950 px-4 py-2 rounded-full font-semibold hover:bg-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
      >
        Ler mais
      </Link>
    </article>
  );
}