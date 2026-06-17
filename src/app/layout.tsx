import "./globals.css";
import Navbar from "./components/Navbar";
import Rodape from "./components/Rodape";

export const metadata = {
  title: "Cores e Contrastes na Web",
  description: "Projeto de Programação Web I",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="flex min-h-screen flex-col md:flex-row">
          <Navbar />

          <div className="flex-1 min-h-screen border-t border-slate-800/80 bg-slate-950 md:border-t-0 md:border-l">
            <main>{children}</main>
            <Rodape />
          </div>
        </div>
      </body>
    </html>
  );
}