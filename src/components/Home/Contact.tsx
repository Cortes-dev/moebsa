'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    mensaje: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  // Función para manejar cambios en el formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Función para enviar el formulario (puedes conectarlo a tu backend o servicio de email)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Aquí puedes agregar la lógica para enviar el formulario
    // Por ahora, simplemente simularemos el envío
    console.log('Datos del formulario:', formData)
    
    // Simular envío
    setTimeout(() => {
      alert('¡Mensaje enviado! Nos pondremos en contacto contigo pronto.')
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        empresa: '',
        mensaje: ''
      })
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título de la Sección */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contáctanos
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos listos para atender tus necesidades. Contáctanos para una cotización personalizada
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Columna Izquierda - Información de Contacto */}
          <div className="space-y-8">
            {/* Tarjeta de Información */}
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-400 rounded-2xl p-8 shadow-xl text-gray-900">
              <h3 className="text-3xl font-bold mb-6">Información de Contacto</h3>
              <div className="space-y-6">
                {/* Dirección */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <MapPin className="text-gray-900" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Dirección</h4>
                    <p className="text-gray-900">
                      Carrt. Núm. 2, km. 166+800<br />
                      Int. 400 Sector Aeropuerto<br />
                      Nava, Coahuila, México
                    </p>
                  </div>
                </div>

                {/* Teléfonos */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Phone className="text-gray-900" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Teléfonos</h4>
                    <p className="text-gray-900">
                      <a href="tel:528787864201" className="hover:underline">+52 (878) 786-4201</a><br />
                      <a href="tel:528787864202" className="hover:underline">+52 (878) 786-4202</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Mail className="text-gray-900" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-900">
                      <a href="mailto:gerencia1@moebsapn.com" className="hover:underline">
                        gerencia1@moebsapn.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Horario */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <Clock className="text-gray-900" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Horario de Atención</h4>
                    <p className="text-gray-900">
                      Lunes a Viernes: 8:00 AM - 6:00 PM<br />
                      Sábado: 9:00 AM - 2:00 PM<br />
                      Servicio de Emergencia 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa (Google Maps Embed) */}
            <div className="rounded-2xl overflow-hidden shadow-xl h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7004.323201664167!2d-100.546194!3d28.6249184!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x865ff5f2978dd065%3A0x57adee3425752400!2sMoebsa%20Montacargas%20y%20Equipos%20industriales%20del%20Bravo%20S.A%20de%20C.V!5e0!3m2!1ses-419!2sus!4v1767494641334!5m2!1ses-419!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de MOEBSA"
              ></iframe>
            </div>
          </div>

          {/* Columna Derecha - Formulario de Contacto */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Solicita una Cotización</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre */}
              <div>
                <label htmlFor="nombre" className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-yellow-500 focus:outline-none transition-colors"
                  placeholder="Juan Pérez"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-yellow-500 focus:outline-none transition-colors"
                  placeholder="ejemplo@empresa.com"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label htmlFor="telefono" className="block text-sm font-semibold text-gray-700 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-yellow-500 focus:outline-none transition-colors"
                  placeholder="(878) 123-4567"
                />
              </div>

              {/* Empresa */}
              <div>
                <label htmlFor="empresa" className="block text-sm font-semibold text-gray-700 mb-2">
                  Empresa
                </label>
                <input
                  type="text"
                  id="empresa"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-yellow-500 focus:outline-none transition-colors"
                  placeholder="Nombre de tu empresa"
                />
              </div>

              {/* Mensaje */}
              <div>
                <label htmlFor="mensaje" className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-yellow-500 focus:outline-none transition-colors resize-none"
                  placeholder="Cuéntanos qué necesitas..."
                ></textarea>
              </div>

              {/* Botón de Enviar */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-500 text-gray-900 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  'Enviando...'
                ) : (
                  <>
                    Enviar Mensaje
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
