'use client'

import { Truck, Wrench, Settings, Clock, Users, Package, Zap, Shield } from 'lucide-react'

const Services = () => {
  // Definición de productos principales
  const productos = [
    {
      icon: <Truck size={32} />,
      title: 'Montacargas Eléctricos y de Combustión',
      description: 'Con y sin desplazador, capacidades que se adecuan a las necesidades de nuestros clientes.'
    },
    {
      icon: <Package size={32} />,
      title: 'Plataformas de Elevación',
      description: 'Equipos especializados para trabajos en altura con máxima seguridad.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Patines Hidráulicos y Eléctricos',
      description: 'Carretillas eléctricas y patines hidráulicos para manejo eficiente de carga.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Baterías y Refacciones',
      description: 'Baterías extras y refacciones originales de la más alta calidad.'
    }
  ]

  // Definición de servicios ofrecidos
  const servicios = [
    {
      icon: <Settings size={28} />,
      title: 'Pólizas de Mantenimiento',
      description: 'Mantenimiento preventivo y correctivo para máxima disponibilidad de equipos.'
    },
    {
      icon: <Clock size={28} />,
      title: 'Servicios Urgentes 24/7',
      description: 'Atención inmediata para emergencias con taller móvil disponible.'
    },
    {
      icon: <Users size={28} />,
      title: 'Asesoría Personalizada',
      description: 'Expertos que recomiendan el equipo ideal según tus necesidades.'
    },
    {
      icon: <Wrench size={28} />,
      title: 'Taller Especializado',
      description: 'Técnicos certificados y almacén completo de refacciones.'
    }
  ]

  return (
    <section id="servicios" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título de Productos */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Productos
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Contamos con una amplia gama de equipos de las marcas más reconocidas de la industria
          </p>
        </div>

        {/* Grid de Productos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {productos.map((producto, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-yellow-400 group"
            >
              <div className="bg-yellow-500 text-white w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-400 transition-colors shadow-md">
                {producto.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{producto.title}</h3>
              <p className="text-gray-600 leading-relaxed">{producto.description}</p>
            </div>
          ))}
        </div>

        {/* Sección de Renta a Largo Plazo */}
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl p-8 md:p-12 mb-20 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Renta a Largo Plazo
              </h3>
              <p className="text-lg text-gray-900 leading-relaxed">
                El arrendamiento de montacargas a largo plazo es la mejor alternativa para minimizar 
                costos de operación y servicio. Contamos con una gran variedad de equipos y modelos 
                recientes. Si el equipo rentado sufre algún daño, será reemplazado a la brevedad.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border border-white/40">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-yellow-500 font-bold">✓</span>
                  </div>
                  <span className="text-gray-900 font-medium">Minimiza costos de operación</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-yellow-500 font-bold">✓</span>
                  </div>
                  <span className="text-gray-900 font-medium">Equipos recientes y bien mantenidos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-yellow-500 font-bold">✓</span>
                  </div>
                  <span className="text-gray-900 font-medium">Reemplazo inmediato en caso de daño</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Título de Servicios */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soporte técnico profesional para mantener tus operaciones funcionando sin interrupciones
          </p>
        </div>

        {/* Grid de Servicios */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {servicios.map((servicio, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-yellow-400"
            >
              <div className="text-yellow-500 mb-4">
                {servicio.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{servicio.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{servicio.description}</p>
            </div>
          ))}
        </div>

        {/* Lista Detallada de Lo Que Ofrecemos */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Columna de Ofrecemos */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-2 h-8 bg-yellow-500 rounded"></div>
                Ofrecemos
              </h3>
              <ul className="space-y-4">
                {[
                  'Pólizas de mantenimiento preventivo y correctivo',
                  'Mantenimientos correctivos especializados',
                  'Servicios urgentes 24/7',
                  'Asesoría personalizada para tu negocio',
                  'Taller móvil con técnicos a domicilio'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna de Contamos Con */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-2 h-8 bg-yellow-500 rounded"></div>
                Contamos Con
              </h3>
              <ul className="space-y-4">
                {[
                  'Técnicos especializados certificados',
                  'Taller de servicio completamente equipado',
                  'Unidades móviles equipadas',
                  'Almacén completo de refacciones',
                  'Venta de refacciones y llantas originales'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">✓</span>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Equipos que Atendemos */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Damos Servicio a Equipos Como:</h3>
            <p className="text-gray-700">
              Montacargas, plataformas de elevación, patines eléctricos e hidráulicos, rampas para andén, 
              cortinas industriales, y más.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
