# 🚀 MOEBSA - Landing Page Profesional

Landing page moderna y profesional para **MOEBSA**, empresa líder en renta y venta de montacargas en Nava, Coahuila, México.

---

## 🎯 Inicio Rápido

### 1. Instalar Dependencias
```bash
pnpm install
```

### 2. Agregar Imágenes
Coloca tus imágenes en `public/images/`:
- `portada.jpg` (imagen principal)
- `1.jpg` a `40.jpg` (galería)

📄 **Ver instrucciones completas**: [IMAGENES_INSTRUCCIONES.md](IMAGENES_INSTRUCCIONES.md)

### 3. Ejecutar en Desarrollo
```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📚 Documentación Completa

### 🚀 Para Empezar
- **[INICIO_RAPIDO.md](INICIO_RAPIDO.md)** - Guía de inicio paso a paso
- **[IMAGENES_INSTRUCCIONES.md](IMAGENES_INSTRUCCIONES.md)** - Cómo agregar imágenes

### ✅ Gestión del Proyecto
- **[CHECKLIST.md](CHECKLIST.md)** - Lista de tareas pendientes
- **[ENTREGA_FINAL.md](ENTREGA_FINAL.md)** - Resumen de la entrega

### 💼 Información Comercial
- **[PROPUESTA_COMERCIAL.md](PROPUESTA_COMERCIAL.md)** - Precio y valor
- **[RESUMEN_EJECUTIVO.md](RESUMEN_EJECUTIVO.md)** - Overview completo

---

## ✨ Características

### Secciones Implementadas
- ✅ **Hero Section** - Banner principal con estadísticas
- ✅ **Sobre Nosotros** - Misión, Visión, Objetivo
- ✅ **Productos** - Montacargas y equipos disponibles
- ✅ **Servicios** - Mantenimiento y reparación
- ✅ **Galería** - 40 imágenes con modal interactivo
- ✅ **Contacto** - Formulario y mapa integrado
- ✅ **Navbar** - Navegación fija con scroll suave
- ✅ **Footer** - Con botón flotante de WhatsApp

### Tecnologías
- **Framework**: Next.js 16
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Iconos**: Lucide React
- **Optimización**: Next.js Image

### SEO Optimizado
- ✅ Metadata completa
- ✅ Open Graph para redes sociales
- ✅ Keywords estratégicos
- ✅ Geolocalización
- ✅ Performance optimizado

---

## 📂 Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx       # Configuración y SEO
│   └── page.tsx         # Página principal
└── components/
    ├── Navbar.tsx       # Barra de navegación
    ├── Footer.tsx       # Pie de página
    └── Home/
        ├── Header.tsx      # Hero section
        ├── AboutUs.tsx     # Sobre nosotros
        ├── Services.tsx    # Servicios
        ├── Gallery.tsx     # Galería
        └── Contact.tsx     # Contacto
```

---

## 🎨 Personalización

### Cambiar Textos
Los textos están en cada componente. Edita los archivos en `src/components/Home/`.

### Cambiar Colores
El color principal (amarillo) usa las clases de Tailwind:
- `yellow-500` - Principal
- `yellow-400` - Más claro
- `yellow-600` - Más oscuro

### Actualizar Imágenes
Reemplaza los archivos en `public/images/` manteniendo los mismos nombres.

---

## 🚀 Deployment

### Vercel (Recomendado - Gratis)
```bash
npm i -g vercel
vercel
```

### Build para Producción
```bash
pnpm build
pnpm start
```

---

## 📞 Soporte

Incluye 1 mes de soporte técnico:
- Respuesta en 24 horas
- Vía WhatsApp o Email
- Resolución de problemas
- Ajustes menores

---

## 📋 Comandos Útiles

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Compilar para producción
pnpm start        # Ejecutar build de producción
pnpm lint         # Verificar código
```

---

## 🎯 Próximos Pasos

1. ✅ Agregar imágenes en `public/images/`
2. ✅ Ejecutar `pnpm dev`
3. ✅ Revisar y personalizar contenido
4. ✅ Deploy a Vercel
5. ✅ ¡Lanzar al público!

---

## 💡 Ayuda

¿Necesitas ayuda? Lee la documentación:
1. [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Para comenzar
2. [IMAGENES_INSTRUCCIONES.md](IMAGENES_INSTRUCCIONES.md) - Para imágenes
3. [CHECKLIST.md](CHECKLIST.md) - Para tareas

---

## 📄 Licencia

© 2026 MOEBSA. Todos los derechos reservados.

---

**Desarrollado profesionalmente para MOEBSA**  
*Piedras Negras, Coahuila, México*

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
