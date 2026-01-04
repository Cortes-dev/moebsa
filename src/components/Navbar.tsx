'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Detectar scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Función para hacer scroll suave a las secciones
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  // Enlaces de navegación
  const navLinks = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Nosotros', id: 'nosotros' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Galería', id: 'galeria' },
    { name: 'Contacto', id: 'contacto' }
  ]

  return (
    <>
      {/* Barra Superior de Contacto */}
      <div className="bg-gray-900 text-white py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:528787864201" className="flex items-center gap-2 hover:text-yellow-500 transition-colors">
                <Phone size={16} />
                <span>+52 (878) 786-4201</span>
              </a>
              <a href="mailto:gerencia1@moebsapn.com" className="flex items-center gap-2 hover:text-yellow-500 transition-colors">
                <Mail size={16} />
                <span>gerencia1@moebsapn.com</span>
              </a>
            </div>
            <div className="text-gray-300">
              Servicio de Emergencia 24/7
            </div>
          </div>
        </div>
      </div>

      {/* Navbar Principal */}
      <nav 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-lg' 
            : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 cursor-pointer" onClick={() => scrollToSection('inicio')}>
              <div className="flex items-center gap-3">
                <img 
                  src="/images/logo.svg" 
                  alt="MOEBSA Logo" 
                  className="h-20 w-auto"
                />
              </div>
            </div>

            {/* Enlaces de Navegación - Desktop */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-gray-700 hover:text-yellow-500 font-semibold transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 group-hover:w-full transition-all duration-300"></span>
                </button>
              ))}
            </div>

            {/* Botón de Cotización - Desktop */}
            <div className="hidden md:block">
              <button
                onClick={() => scrollToSection('contacto')}
                className="bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Solicitar Cotización
              </button>
            </div>

            {/* Botón de Menú Móvil */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Menú Móvil */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left text-gray-700 hover:text-yellow-500 font-semibold py-2 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contacto')}
                className="w-full bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 shadow-md"
              >
                Solicitar Cotización
              </button>
              
              {/* Información de Contacto en Móvil */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <a href="tel:528787864201" className="flex items-center gap-2 text-gray-600 hover:text-yellow-500">
                  <Phone size={18} />
                  <span>+52 (878) 786-4201</span>
                </a>
                <a href="mailto:gerencia1@moebsapn.com" className="flex items-center gap-2 text-gray-600 hover:text-yellow-500">
                  <Mail size={18} />
                  <span>gerencia1@moebsapn.com</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar
