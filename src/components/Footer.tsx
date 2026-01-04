'use client'

import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  // Función para scroll suave
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Sección Principal del Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Columna 1 - Sobre la Empresa */}
          <div>
            <div className="bg-yellow-500 text-gray-900 font-bold text-2xl px-4 py-2 rounded-lg shadow-md inline-block mb-4">
              MOEBSA
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Empresa líder en renta y venta de montacargas en Coahuila. 
              Comprometidos con la calidad y satisfacción de nuestros clientes.
            </p>
            {/* Redes Sociales */}
            <div className="flex gap-4">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition-all"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition-all"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-lg hover:bg-yellow-500 hover:text-gray-900 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Columna 2 - Enlaces Rápidos */}
          <div>
            <h3 className="text-xl font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {[
                { name: 'Inicio', id: 'inicio' },
                { name: 'Nosotros', id: 'nosotros' },
                { name: 'Servicios', id: 'servicios' },
                { name: 'Galería', id: 'galeria' },
                { name: 'Contacto', id: 'contacto' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-yellow-500 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 - Servicios */}
          <div>
            <h3 className="text-xl font-bold mb-4">Nuestros Servicios</h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Renta de Montacargas</li>
              <li>• Venta de Montacargas</li>
              <li>• Mantenimiento Preventivo</li>
              <li>• Mantenimiento Correctivo</li>
              <li>• Refacciones Originales</li>
              <li>• Servicio de Emergencia 24/7</li>
            </ul>
          </div>

          {/* Columna 4 - Contacto */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                <div className="text-gray-300 text-sm">
                  Carrt. Núm. 2, km. 166+800<br />
                  Int. 400 Sector Aeropuerto<br />
                  Nava, Coahuila, México
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="text-yellow-500 flex-shrink-0" size={20} />
                <div className="text-gray-300 text-sm">
                  <a href="tel:528787864201" className="hover:text-yellow-500 transition-colors">
                    +52 (878) 786-4201
                  </a>
                  <br />
                  <a href="tel:528787864202" className="hover:text-yellow-500 transition-colors">
                    +52 (878) 786-4202
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-yellow-500 flex-shrink-0" size={20} />
                <a 
                  href="mailto:gerencia1@moebsapn.com" 
                  className="text-gray-300 text-sm hover:text-yellow-500 transition-colors"
                >
                  gerencia1@moebsapn.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra Inferior del Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} MOEBSA. Todos los derechos reservados.
            </div>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                Política de Privacidad
              </button>
              <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                Términos y Condiciones
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Botón flotante de WhatsApp (opcional) */}
      <a
        href="https://wa.me/528787864201"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 z-50"
        aria-label="Contactar por WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  )
}

export default Footer
