import { Quicksand } from "next/font/google";
import "./globals.css";

// Quicksand é uma fonte redonda/geométrica — dá o lado "kawaii" aos títulos.
// A variável CSS gerada aqui sobrescreve o fallback --fonte-titulo definido
// em globals.css assim que a classe é aplicada no <html>.
const quicksand = Quicksand({
  variable: "--fonte-titulo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "Jacques Cruz — Portfólio",
  description: "Portfólio de design gráfico, editorial e ilustração de Jacques Cruz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={quicksand.variable}>
      <body>{children}</body>
    </html>
  );
}
