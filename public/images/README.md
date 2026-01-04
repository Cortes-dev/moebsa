# 📸 Carpeta de Imágenes

## Instrucciones

Esta carpeta debe contener todas las imágenes de tu sitio web.

### Imágenes Requeridas:

1. **portada.jpg** - Imagen principal del Hero (800x1000px recomendado)
2. **1.jpg a 24.jpg** - Imágenes de la galería (800x800px recomendado para mejor calidad)
3. **og-image.jpg** - Para redes sociales (1200x630px) - Opcional

### Estructura Final:

```
images/
├── portada.jpg
├── og-image.jpg (opcional)
├── 1.jpg
├── 2.jpg
├── 3.jpg
...
└── 24.jpg
```

### ¿Tienes más o menos imágenes?

**La galería es completamente responsiva y flexible**. Puedes tener cualquier cantidad de imágenes.

Si tienes un número diferente de imágenes (por ejemplo, 15 o 30), simplemente:
1. Nómbralas secuencialmente: `1.jpg`, `2.jpg`, `3.jpg`, etc.
2. Abre el archivo `src/components/Home/Gallery.tsx`
3. Cambia el número en la línea que dice `Array.from({ length: 24 }, ...`
4. Reemplaza `24` con tu número de imágenes

**El diseño se ajustará automáticamente.**

### ¿No tienes las imágenes?

Lee el archivo **IMAGENES_INSTRUCCIONES.md** en la raíz del proyecto para instrucciones detalladas sobre:
- Qué tipo de fotos tomar
- Cómo optimizarlas
- Dimensiones recomendadas
- Tips profesionales

---

**Nota**: Sin estas imágenes, el sitio mostrará errores. Asegúrate de agregar las imágenes antes de ejecutar el proyecto en producción.

