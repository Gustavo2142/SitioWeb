import type { Metadata, Viewport } from "next";
import "./styles/estudio.css";
import "./styles/sitio.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10101b",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gux-studio.pages.dev"),
  title: "GUX Studio · Diseño y Desarrollo de Sitios Web en Chile",
  description:
    "Diseñamos sitios web a medida para empresas, marcas y campañas en Chile. Páginas rápidas, diseño editorial y adaptadas a celular. ¡Cotiza tu proyecto hoy!",
  alternates: {
    canonical: "https://gux-studio.pages.dev/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "https://gux-studio.pages.dev/",
    title: "GUX Studio · Diseño y Desarrollo de Sitios Web en Chile",
    description:
      "Sitios web a medida para empresas, marcas y campañas en Chile. Páginas rápidas, diseño editorial y adaptadas a celular.",
    images: [
      {
        url: "https://gux-studio.pages.dev/assets/gux-studio-compartir.jpg",
        width: 1200,
        height: 630,
        alt: "GUX Studio · Diseño web a medida en Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GUX Studio · Diseño web a medida en Chile",
    description:
      "Sitios web a medida para negocios, marcas y campañas en Chile.",
    images: [
      {
        url: "https://gux-studio.pages.dev/assets/gux-studio-compartir.jpg",
        alt: "GUX Studio · Diseño web a medida en Chile",
      },
    ],
  },
  icons: {
    icon: [{ url: "/assets/gux.png", type: "image/png" }],
    apple: [{ url: "/assets/gux.png" }],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <head>
        <link
          rel="preload"
          href="/assets/geist-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/ambar.webp"
          as="image"
          type="image/webp"
          media="(min-width: 961px)"
        />
        <link
          rel="preload"
          href="/assets/ambar-movil.webp"
          as="image"
          type="image/webp"
          media="(max-width: 960px)"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
