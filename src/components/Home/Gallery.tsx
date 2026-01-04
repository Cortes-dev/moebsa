'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Array con las rutas de las imágenes disponibles (1 a 24)
  // Las imágenes están en public/images/ nombradas como 1.jpg, 2.jpg, etc.
  const images = Array.from({ length: 24 }, (_, i) => ({
    id: i + 1,
    src: `/images/${i + 1}.webp`,
    alt: `Montacargas y equipos industriales MOEBSA - Galería ${i + 1}`
  }))

  // Función para abrir el modal de imagen
  const openModal = (index: number) => {
    setSelectedImage(index)
  }

  // Función para cerrar el modal
  const closeModal = () => {
    setSelectedImage(null)
  }

  // Función para navegar a la imagen anterior
  const previousImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + images.length) % images.length)
    }
  }

  // Función para navegar a la siguiente imagen
  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  // Manejo de teclas para navegación
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeModal()
    if (e.key === 'ArrowLeft') previousImage()
    if (e.key === 'ArrowRight') nextImage()
  }

  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título de la Galería */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestro Inventario
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora nuestro amplio catálogo de montacargas y equipos industriales disponibles
          </p>
        </div>

        {/* Grid de Imágenes Profesional */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="relative aspect-square group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-yellow-400"
              onClick={() => openModal(index)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              {/* Overlay gradiente profesional */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-4">
                <div className="text-white font-bold text-sm flex items-center gap-2 bg-yellow-500 px-4 py-2 rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                  Ver Detalles
                </div>
              </div>
              
              {/* Número de imagen en la esquina */}
              <div className="absolute top-2 right-2 bg-yellow-500 text-gray-900 font-bold text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                #{image.id}
              </div>
            </div>
          ))}
        </div>

        {/* Modal de Imagen en Pantalla Completa */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
            onKeyDown={handleKeyDown}
            tabIndex={0}
          >
            {/* Botón de Cerrar Mejorado */}
            <button
              className="absolute top-4 right-4 bg-yellow-500 hover:bg-yellow-400 text-gray-900 p-3 rounded-full shadow-lg transition-all z-20 hover:scale-110"
              onClick={closeModal}
              aria-label="Cerrar galería"
            >
              <X size={28} strokeWidth={2.5} />
            </button>

            {/* Botón Anterior Mejorado */}
            <button
              className="absolute left-4 md:left-8 bg-white/10 backdrop-blur-sm hover:bg-yellow-500 text-white hover:text-gray-900 p-4 rounded-full transition-all z-20 hover:scale-110 border-2 border-white/20"
              onClick={(e) => {
                e.stopPropagation()
                previousImage()
              }}
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={32} strokeWidth={2.5} />
            </button>

            {/* Contenedor de Imagen Principal con Información */}
            <div
              className="relative max-w-6xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Imagen */}
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={images[selectedImage].src}
                  alt={images[selectedImage].alt}
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                  quality={95}
                />
              </div>
              
              {/* Info de la imagen */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-6 pb-16">
                <p className="text-white text-center text-sm md:text-base">
                  {images[selectedImage].alt}
                </p>
              </div>
            </div>

            {/* Botón Siguiente Mejorado */}
            <button
              className="absolute right-4 md:right-8 bg-white/10 backdrop-blur-sm hover:bg-yellow-500 text-white hover:text-gray-900 p-4 rounded-full transition-all z-20 hover:scale-110 border-2 border-white/20"
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
              aria-label="Imagen siguiente"
            >
              <ChevronRight size={32} strokeWidth={2.5} />
            </button>

            {/* Contador de Imágenes Mejorado */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-full shadow-xl z-20">
              <span className="text-lg">{selectedImage + 1}</span>
              <span className="mx-2 opacity-50">/</span>
              <span className="text-lg opacity-75">{images.length}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
