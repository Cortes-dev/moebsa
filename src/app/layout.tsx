import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Configuración de la fuente Inter de Google Fonts
// swap: muestra fuente del sistema hasta que Inter cargue (mejora rendimiento)
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

// ============================================
// METADATA PARA SEO Y REDES SOCIALES
// ============================================
// Esta configuración optimiza la página para:
// - Motores de búsqueda (Google, Bing)
// - Redes sociales (Facebook, Twitter, LinkedIn)
// - Geolocalización (importante para búsquedas locales)
export const metadata: Metadata = {
  // Título principal (aparece en la pestaña del navegador y resultados de búsqueda)
  title: "MOEBSA - Renta y Venta de Montacargas en Nava, Coahuila | Servicio Profesional",
  
  // Descripción que aparece en resultados de búsqueda (máx 160 caracteres recomendado)
  description: "MOEBSA ofrece renta y venta de montacargas en Nava, Coahuila. Mantenimiento preventivo y correctivo, refacciones originales, servicio 24/7. Marcas líderes: Hyster, Caterpillar, Yale, Crown.",
  
  // Palabras clave para SEO (ayudan a los buscadores a entender el contenido)
  keywords: [
    "montacargas Coahuila",
    "renta de montacargas Nava",
    "venta de montacargas",
    "mantenimiento de montacargas",
    "montacargas eléctricos",
    "montacargas de combustión",
    "MOEBSA",
    "Piedras Negras Coahuila",
    "refacciones montacargas",
    "servicio montacargas 24/7"
  ],
  
  // Información del autor/empresa
  authors: [{ name: "MOEBSA" }],
  creator: "MOEBSA",
  publisher: "MOEBSA",
  
  // Desactivar detección automática de formatos (evita enlaces no deseados)
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  
  // URL base del sitio (importante para Open Graph y enlaces canónicos)
  metadataBase: new URL('https://moebsapn.com'),
  
  // Open Graph: metadata para cuando se comparte en Facebook, WhatsApp, LinkedIn
  openGraph: {
    title: "MOEBSA - Líder en Renta y Venta de Montacargas",
    description: "Soluciones profesionales en montacargas para la industria. Renta, venta, mantenimiento y refacciones",
    url: 'https://moebsapn.com',
    siteName: 'MOEBSA',
    locale: 'es_MX', // Español de México
    type: 'website',
    images: [
      {
        url: '/images/logo_png.png', // ⚠️ PENDIENTE: Crear esta imagen 1200x630px
        width: 1200,
        height: 630,
        alt: 'MOEBSA - Montacargas Profesionales',
      }
    ],
  },
  
  // Twitter Cards: metadata específica para Twitter/X
  twitter: {
    card: 'summary_large_image',
    title: 'MOEBSA - Renta y Venta de Montacargas',
    description: 'Soluciones profesionales en montacargas para la industria en Coahuila',
    images: ['/images/logo_png.png'], // ⚠️ PENDIENTE: Crear esta imagen
  },
  
  // Configuración de robots de búsqueda (cómo indexar el sitio)
  robots: {
    index: true, // Permitir indexar en buscadores
    follow: true, // Seguir enlaces de la página
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1, // Sin límite de preview de videos
      'max-image-preview': 'large', // Permitir previews grandes de imágenes
      'max-snippet': -1, // Sin límite de texto en snippets
    },
  },
  
  // ⚠️ IMPORTANTE: Reemplazar con tu código real de Google Search Console
  // Para obtenerlo: https://search.google.com/search-console
  verification: {
    google: 'tu-codigo-de-verificacion-google', // TODO: Actualizar después del deploy
  },
  
  // Icono del sitio (favicon) - ahora usando tu logo
  icons: {
    icon: '/images/logo.svg', // ✅ Tu logo SVG
  },
};

// ============================================
// LAYOUT ROOT DE LA APLICACIÓN
// ============================================
// Este componente envuelve todas las páginas del sitio
// Incluye: Navbar, contenido de la página, y Footer
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // lang="es-MX": especifica el idioma para accesibilidad y SEO
    // scroll-smooth: habilita scroll suave para navegación en la página
    <html lang="es-MX" className="scroll-smooth">      
      {/* 
        antialiased: mejora la renderización de fuentes
        inter.className: aplica la fuente Inter a todo el sitio
      */}
      <body className={`${inter.className} antialiased`}>
        {/* Navegación superior (sticky) */}
        <Navbar />
        
        {/* Contenido principal de cada página */}
        {children}
        
        {/* Pie de página con información de contacto */}
        <Footer />
      </body>
    </html>
  );
}
