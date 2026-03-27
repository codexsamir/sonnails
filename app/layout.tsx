import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sonnailsshop.com"),
  title: "SON-NAILS BEAUTY SALÓN | Uñas Igualada & Productos Profesionales",
  description:
    "Diseños de uñas premium, servicios de belleza y productos profesionales en Igualada. Reserva cita y compra con confianza.",
  keywords: [
    "Uñas Igualada",
    "Productos uñas profesionales",
    "nail salon Igualada",
    "semi permanente",
    "gel nails"
  ],
  openGraph: {
    title: "SON-NAILS BEAUTY SALÓN / SONNAILSSHOP",
    description:
      "Experiencia híbrida salón + tienda: reserva de servicios y compra de productos en un mismo lugar.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="font-[var(--font-inter)] antialiased">{children}</body>
    </html>
  );
}
