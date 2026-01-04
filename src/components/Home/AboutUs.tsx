'use client'

import { Target, Eye, Rocket, Award } from 'lucide-react'

const AboutUs = () => {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título Principal de la Sección */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ¿Quiénes Somos?
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            MOEBSA es una compañía dedicada a prestar sus servicios a la industria, comercio y logística de almacenes 
            en lo que respecta a la renta y venta de montacargas en general.
          </p>
        </div>

        {/* Grid de Misión, Visión y Objetivo */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Tarjeta de Misión */}
          <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-yellow-100">
            <div className="bg-yellow-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <Target className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
            <p className="text-gray-700 leading-relaxed">
              Nuestro principal objetivo es apoyar a nuestros clientes con productos de excelente calidad, 
              ayudándolos a ser más rentables, eficientes y productivos en su empresa, ofreciendo en todo momento 
              equipos de óptima calidad, asesoría personalizada y servicios que se adecúen a sus necesidades 
              y a precios accesibles.
            </p>
          </div>

          {/* Tarjeta de Visión */}
          <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-yellow-100">
            <div className="bg-yellow-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <Eye className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Visión</h3>
            <p className="text-gray-700 leading-relaxed">
              Permanecer en la preferencia y lograr el desarrollo de toda clase de clientes, consolidándonos 
              como la empresa líder en el sector de renta y venta de montacargas en la región.
            </p>
          </div>

          {/* Tarjeta de Objetivo */}
          <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-yellow-100">
            <div className="bg-yellow-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-md">
              <Rocket className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Objetivo</h3>
            <p className="text-gray-700 leading-relaxed">
              Cumplir los requisitos y expectativas de nuestros clientes a base de proveer equipos y servicios 
              de excelente calidad a precios accesibles, así como brindar un excelente servicio tanto a pequeños 
              como grandes clientes.
            </p>
          </div>
        </div>

        {/* Sección de Política de Calidad */}
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <div className="flex justify-center mb-6">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-lg">
              <Award className="text-yellow-500" size={40} />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Política de Calidad</h3>
          <p className="text-xl text-gray-900 max-w-3xl mx-auto leading-relaxed font-medium">
            Personalización y mejoras continuas para cada uno de nuestros clientes.
          </p>
        </div>

        {/* Sección de Marcas Líderes */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Trabajamos con las Marcas Líderes</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500 font-bold text-lg">
            <span className="hover:text-yellow-500 transition-colors">HYSTER</span>
            <span className="hover:text-yellow-500 transition-colors">CATERPILLAR</span>
            <span className="hover:text-yellow-500 transition-colors">BIG JOE</span>
            <span className="hover:text-yellow-500 transition-colors">YALE</span>
            <span className="hover:text-yellow-500 transition-colors">CROWN</span>
            <span className="hover:text-yellow-500 transition-colors">RAYMOND</span>
          </div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Marcas líderes que de la mano del profesionalismo y atención de nuestro personal nos hacen 
            una empresa seria y responsable en la atención de las necesidades de nuestros clientes.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
