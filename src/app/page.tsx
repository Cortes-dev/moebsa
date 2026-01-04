import Header from '@/components/Home/Header'
import AboutUs from '@/components/Home/AboutUs'
import Services from '@/components/Home/Services'
import Gallery from '@/components/Home/Gallery'
import Contact from '@/components/Home/Contact'

const HomePage = () => {
  return (
    <main className="min-h-screen" id="inicio">
      {/* Sección Hero */}
      <Header />
      
      {/* Sección Sobre Nosotros */}
      <AboutUs />
      
      {/* Sección de Servicios y Productos */}
      <Services />
      
      {/* Sección de Galería */}
      <Gallery />
      
      {/* Sección de Contacto */}
      <Contact />
    </main>
  )
}

export default HomePage
