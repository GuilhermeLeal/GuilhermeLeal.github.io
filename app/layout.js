import "./globals.css";

export const metadata = {
  title: "Guilherme Gordilho — Portfólio",
  description:
    "Projetos de desenvolvimento de software, interfaces web, dados e estudos de DevOps de Guilherme Gordilho.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080a0f",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
