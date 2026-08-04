import "./globals.css";

export const metadata = {
  title: "HablaFlow",
  description: "Spanisch lernen durch aktive Produktion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
