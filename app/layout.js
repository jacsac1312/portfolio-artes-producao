import "./globals.css";

export const metadata = {
  title: "Jacques Cruz — Portfólio",
  description: "Portfólio de design gráfico, editorial e ilustração de Jacques Cruz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
