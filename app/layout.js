import "./globals.css";

export const metadata = {
  title: "Thekiso Mokhele — Visual Artist & Filmmaker",
  description:
    "Thekiso Mokhele is a South African photographer, filmmaker and AI artist exploring identity, memory and imagined African futures. Reality is only the beginning.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
