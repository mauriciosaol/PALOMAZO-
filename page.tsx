import Image from 'next/image'
import { Phone, MessageCircle, Sparkles, Star } from 'lucide-react'
import FloatingWhatsApp from './components/floating-whatsapp'
import AnimatedSection from './components/animated-section'

export default function Home() {
  const whatsapp1 = '5529047523'
  const whatsapp2 = '5531478348'
  const phone = '5594465400'

  const dulces = [
    { name: 'Caramelo', icon: '🍮' },
    { name: 'Cereza', icon: '🍒' },
    { name: 'Manzana Verde', icon: '🍏' },
    { name: 'Mora Azul', icon: '🫐' },
    { name: 'Arcoiris', icon: '🌈' },
  ]

  const saladas = [
    { name: 'Mantequilla', icon: '🧈' },
    { name: 'Adobo', icon: '🌶️' },
    { name: 'Chipotle', icon: '🌶️' },
    { name: 'Queso Cheddar', icon: '🧀' },
    { name: 'Habanero', icon: '🔥' },
    { name: 'Flamin Hot', icon: '🔥' },
    { name: 'Queso Jalapeño', icon: '🧀' },
    { name: 'Esquites', icon: '🌽' },
    { name: 'Mango Habanero', icon: '🥭' },
    { name: 'Doritos Nachos', icon: '🔶' },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='https://images.unsplash.com/vector-1762975835645-19ba722a0efb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FF8C00' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="container mx-auto px-4 py-12 relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-4xl mx-auto">
              {/* Logo */}
              <div className="mb-8 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 drop-shadow-2xl">
                  <Image
                    src="/logo.jpeg"
                    alt="Palomazo Pop - Palomitas Gourmet"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-yellow-600 to-orange-600 animate-gradient">
                ¡Las Mejores Palomitas Gourmet!
              </h1>

              {/* Slogan */}
              <p className="text-2xl md:text-3xl font-bold mb-6 text-amber-700 italic">
                &ldquo;Saciando un antojo al paladar&rdquo;
              </p>

              <p className="text-xl md:text-2xl text-gray-700 mb-4 font-medium">
                Sabores únicos que conquistan tu paladar
              </p>

              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Dulces, saladas y picantes. Perfectas para cualquier ocasión.
                <span className="block mt-2 text-orange-600 font-semibold">¡Pedidos y contrataciones para eventos!</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <a
                  href={`https://wa.me/52${whatsapp1}?text=¡Hola!%20Quiero%20ordenar%20Palomazo%20Pop%20🍿`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center"
                >
                  <MessageCircle className="w-6 h-6" />
                  Ordenar por WhatsApp
                </a>
                <a
                  href={`tel:${phone}`}
                  className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center"
                >
                  <Phone className="w-6 h-6" />
                  Llamar Ahora
                </a>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">Calidad Premium</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold">Sabores Únicos</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">Entrega Rápida</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-orange-500 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-yellow-600">
                Nuestro Menú
              </h2>
              <p className="text-xl text-gray-600">Elige tu tamaño y sabor favorito</p>
            </div>
          </AnimatedSection>

          {/* DULCES Section */}
          <AnimatedSection>
            <div className="mb-16 bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-xl border-2 border-pink-200">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full font-bold text-2xl md:text-3xl mb-4 shadow-lg">
                  🍬 DULCES 🍬
                </div>
              </div>

              {/* Prices */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-pink-200">
                  <div className="text-5xl mb-3">🍿</div>
                  <h3 className="text-2xl font-bold text-pink-600 mb-2">Individual</h3>
                  <p className="text-4xl font-bold text-gray-800">$15</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-pink-300">
                  <div className="text-5xl mb-3">🍿🍿</div>
                  <h3 className="text-2xl font-bold text-pink-600 mb-2">Duo</h3>
                  <p className="text-4xl font-bold text-gray-800">$25</p>
                </div>
                <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-pink-400">
                  <div className="text-5xl mb-3">🍿🍿🍿</div>
                  <h3 className="text-2xl font-bold text-pink-600 mb-2">Familiar</h3>
                  <p className="text-4xl font-bold text-gray-800">$35</p>
                  <span className="inline-block mt-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">Popular</span>
                </div>
              </div>

              {/* Flavors */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-gray-700">Sabores Disponibles:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {dulces?.map?.((sabor, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 border border-pink-200"
                    >
                      <div className="text-3xl mb-2">{sabor?.icon ?? '🍿'}</div>
                      <p className="font-semibold text-gray-800">{sabor?.name ?? ''}</p>
                    </div>
                  )) ?? []}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* SALADAS Y PICANTES Section */}
          <AnimatedSection>
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 md:p-12 shadow-xl border-2 border-orange-200">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full font-bold text-2xl md:text-3xl mb-4 shadow-lg">
                  🌶️ SALADAS Y PICANTES 🌶️
                </div>
              </div>

              {/* Prices */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-orange-200">
                  <div className="text-5xl mb-3">🍿</div>
                  <h3 className="text-2xl font-bold text-orange-600 mb-2">Individual</h3>
                  <p className="text-4xl font-bold text-gray-800">$10</p>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-orange-300">
                  <div className="text-5xl mb-3">🍿🍿</div>
                  <h3 className="text-2xl font-bold text-orange-600 mb-2">Duo</h3>
                  <p className="text-4xl font-bold text-gray-800">$20</p>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-orange-400">
                  <div className="text-5xl mb-3">🍿🍿🍿</div>
                  <h3 className="text-2xl font-bold text-orange-600 mb-2">Familiar</h3>
                  <p className="text-4xl font-bold text-gray-800">$30</p>
                  <span className="inline-block mt-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">Popular</span>
                </div>
              </div>

              {/* Flavors */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-gray-700">Sabores Disponibles:</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {saladas?.map?.((sabor, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 border border-orange-200"
                    >
                      <div className="text-3xl mb-2">{sabor?.icon ?? '🍿'}</div>
                      <p className="font-semibold text-gray-800">{sabor?.name ?? ''}</p>
                    </div>
                  )) ?? []}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Seasonal Flavor Banner */}
          <AnimatedSection>
            <div className="mt-12 bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-2xl p-8 text-center shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">✨ ⭐ ✨</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                ¡Pregunta por el sabor de temporada!
              </h3>
              <p className="text-white text-lg">Siempre tenemos sorpresas deliciosas para ti</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                ¡Haz tu Pedido Ahora!
              </h2>
              <p className="text-xl text-gray-600">Contáctanos por WhatsApp o teléfono</p>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <a
                  href={`https://wa.me/52${whatsapp1}?text=¡Hola!%20Quiero%20ordenar%20Palomazo%20Pop%20🍿`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex flex-col items-center gap-3"
                >
                  <MessageCircle className="w-12 h-12" />
                  <span>WhatsApp 1</span>
                  <span className="text-2xl">{whatsapp1}</span>
                </a>
                <a
                  href={`https://wa.me/52${whatsapp2}?text=¡Hola!%20Quiero%20ordenar%20Palomazo%20Pop%20🍿`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex flex-col items-center gap-3"
                >
                  <MessageCircle className="w-12 h-12" />
                  <span>WhatsApp 2</span>
                  <span className="text-2xl">{whatsapp2}</span>
                </a>
              </div>

              <div className="text-center">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Phone className="w-6 h-6" />
                  <span>Llámanos: {phone}</span>
                </a>
              </div>

              <div className="mt-8 pt-8 border-t-2 border-gray-200 text-center">
                <p className="text-lg text-gray-700 font-semibold">
                  📦 Pedidos y contrataciones para eventos 🎉
                </p>
                <p className="text-gray-600 mt-2">
                  ¡Hacemos tu celebración más especial con nuestras palomitas gourmet!
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 via-yellow-600 to-orange-600 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <p className="text-2xl font-bold mb-2">Palomazo Pop</p>
            <p className="text-lg opacity-90">Palomitas Gourmet</p>
          </div>
          <div className="flex justify-center gap-6 mb-4">
            <a
              href={`https://wa.me/52${whatsapp1}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300"
              aria-label="WhatsApp 1"
            >
              <MessageCircle className="w-8 h-8" />
            </a>
            <a
              href={`https://wa.me/52${whatsapp2}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300"
              aria-label="WhatsApp 2"
            >
              <MessageCircle className="w-8 h-8" />
            </a>
            <a
              href={`tel:${phone}`}
              className="hover:scale-110 transition-transform duration-300"
              aria-label="Teléfono"
            >
              <Phone className="w-8 h-8" />
            </a>
          </div>
          <p className="text-sm opacity-75">
            © {new Date()?.getFullYear?.()} Palomazo Pop. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp whatsapp={whatsapp1} />
    </main>
  )
}
