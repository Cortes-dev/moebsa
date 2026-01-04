'use client'

import { ArrowRight, CheckCircle, Phone, Mail } from 'lucide-react'
import Image from 'next/image'

const Header = () => {
  // Función para hacer scroll suave a la sección de contacto
  const scrollToContact = () => {
    const contactSection = document.getElementById('contacto')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-yellow-50/30 to-slate-100">
      {/* Patrón de fondo sutil para dar textura profesional */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgb(234, 179, 8) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Contenido Principal */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Columna Izquierda - Contenido de Texto */}
          <div className="space-y-8">
            {/* Badge Distintivo */}
            <div className="inline-flex items-center gap-2 bg-yellow-500 text-white rounded-full px-5 py-2.5 shadow-md">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-sm font-bold tracking-wide">LÍDERES EN RENTA DE MONTACARGAS</span>
            </div>

            {/* Título Principal */}
            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                Soluciones Profesionales en
                <span className="block text-yellow-500 mt-2">Montacargas y Equipos</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-700 max-w-xl leading-relaxed">
                Más de 20 años apoyando a la industria con renta y venta de montacargas de las marcas más confiables. 
                Servicio técnico especializado y refacciones originales.
              </p>
            </div>

            {/* Lista de Beneficios Clave */}
            <div className="space-y-4">
              {[
                'Montacargas Eléctricos y de Combustión',
                'Mantenimiento Preventivo y Correctivo',
                'Refacciones y Llantas de Todas las Marcas',
                'Asesoría Personalizada para tu Empresa'
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-yellow-600 flex-shrink-0" size={24} />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Botones de Llamado a la Acción (CTA) */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={scrollToContact}
                className="group bg-yellow-500 text-zinc-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-2"
              >
                Solicitar Cotización
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <a 
                href="tel:528787864201"
                className="bg-transparent border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:border-yellow-600 hover:text-yellow-600 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Contactar Ahora
              </a>
            </div>

            {/* Estadísticas de la Empresa */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-600">20+</div>
                <div className="text-sm text-gray-600 mt-1">Años de Experiencia</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-600">300+</div>
                <div className="text-sm text-gray-600 mt-1">Clientes Satisfechos</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold text-yellow-600">150+</div>
                <div className="text-sm text-gray-600 mt-1">Equipos Disponibles</div>
              </div>
            </div>
          </div>

          {/* Columna Derecha - Imagen Hero */}
          <div className="hidden lg:block relative">
            <div className="relative">
              {/* Contenedor Principal de Imagen */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-yellow-400">
                {/* Imagen de Hero - Asegúrate de tener una imagen en public/images/hero.jpg */}
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                  <Image 
                    src="/images/portada.jpg" 
                    alt="Montacargas MOEBSA - Soluciones industriales profesionales" 
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                
                {/* Badge Flotante con Información de Contacto */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-yellow-300 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-yellow-600 font-bold text-lg">Disponible 24/7</div>
                      <div className="text-gray-600 text-sm">Servicio de Emergencia</div>
                    </div>
                    <div className="bg-yellow-500 p-3 rounded-lg">
                      <Phone className="text-gray-900" size={24} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Elementos Decorativos de Fondo */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradiente Inferior para Transición Suave */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10"></div>
    </header>
  )
}

export default Header
