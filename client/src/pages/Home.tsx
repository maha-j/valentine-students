import { Heart, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Design Philosophy: Minimalist Modern with Rose Accents
 * - Clean white background with generous whitespace
 * - Soft pink (#E91E63) accents for romance
 * - Poppins Bold for titles, Playfair Display for accents
 * - Smooth animations and hover effects
 * - Asymmetric layout for visual interest
 */

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-body">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
            <span className="font-display text-lg text-gray-900">Valentin</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#messages" className="text-gray-600 hover:text-pink-500 transition-smooth">Messages</a>
            <a href="#gallery" className="text-gray-600 hover:text-pink-500 transition-smooth">Galerie</a>
            <a href="#about" className="text-gray-600 hover:text-pink-500 transition-smooth">À propos</a>
          </nav>
        </div>
      </header>

      {/* Hero Section with Image */}
      <section className="relative overflow-hidden">
        <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className={`space-y-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="space-y-2">
              <p className="text-pink-500 font-semibold text-sm uppercase tracking-wide">
                14 Février
              </p>
              <h1 className="font-display text-5xl md:text-6xl leading-tight">
                Bonne Saint-Valentin !
              </h1>
            </div>

            <p className="text-gray-600 text-lg max-w-md leading-relaxed">
              Une journée spéciale pour célébrer l'amour, l'amitié et les connexions qui nous unissent. 
              Que ce soit l'amour romantique, familial ou amical, chaque lien compte.
            </p>

            <div className="flex gap-4 pt-4">
              <button className="bg-pink-500 text-white px-8 py-3 rounded-lg font-semibold transition-smooth hover:bg-pink-600 hover-lift">
                Envoyer un Message
              </button>
              <button className="border-2 border-pink-500 text-pink-500 px-8 py-3 rounded-lg font-semibold transition-smooth hover:bg-pink-50">
                En Savoir Plus
              </button>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div className={`relative ${isVisible ? 'animate-fadeIn' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Vt2DmJxGwVrQP69Hvkbx9w/sandbox/4lDUnLjpFloHSk4iWRvRNP-img-1_1771148737000_na1fn_aGVyby1iYW5uZXItdmFsZW50aW5l.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVnQyRG1KeEd3VnJRUDY5SHZrYng5dy9zYW5kYm94LzRsRFVuTGpwRmxvSFNrNGlXUnZSTlAtaW1nLTFfMTc3MTE0ODczNzAwMF9uYTFmbl9hR1Z5YnkxaVlXNXVaWEl0ZG1Gc1pXNTBhVzVsLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=cY0WbbfKlt4-I3zlyfZCSwUfaAG3onJTy2tFhW3N3bzgJ55amS2Fs13MoJlg8AmrXAp4~opnx2EtekUobs-82PrxrOGoQhkSh0xAWPXcA-kneEDm3AHCtKEI0wYYRrQmCKeD6FnwcO9Bi1sPjzrATajEounNwI7HUt6hmZLBbR976CXD2mrDR-PlH6tLezzvG-F65GbJ8kvm-ct6IhXLT99GDDjYkJl4FQTb5PW8~mt4~8QP2DvwXw03IYmLDGcje9BFqG38mJ2SxssZkOqef9SL34KSXgXjKCS3Syj3DDpcq7zukxvGjuckaOHJNP7OCJYMThvPk8V1I9r-wgMy0w__"
                alt="Saint-Valentin Banner"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Messages Section */}
      <section id="messages" className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-pink-500 font-semibold text-sm uppercase tracking-wide mb-2">
              Messages Spéciaux
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              Partagez l'Amour
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des messages inspirants pour célébrer chaque type d'amour et de connexion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover-lift transition-smooth border border-gray-100">
              <div className="mb-4">
                <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
              </div>
              <h3 className="font-display text-xl mb-3">Amour Romantique</h3>
              <p className="text-gray-600 leading-relaxed">
                Célébrez la connexion spéciale avec celui ou celle qui fait battre votre cœur. 
                Chaque moment ensemble est un trésor.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover-lift transition-smooth border border-gray-100">
              <div className="mb-4">
                <Sparkles className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="font-display text-xl mb-3">Amitié Sincère</h3>
              <p className="text-gray-600 leading-relaxed">
                Les vrais amis sont des trésors rares. Dites-leur combien ils comptent pour vous 
                et comment ils illuminent votre vie.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm hover-lift transition-smooth border border-gray-100">
              <div className="mb-4">
                <Heart className="w-8 h-8 text-pink-500" />
              </div>
              <h3 className="font-display text-xl mb-3">Amour Familial</h3>
              <p className="text-gray-600 leading-relaxed">
                La famille est le fondement de tout. Exprimez votre gratitude et votre affection 
                à ceux qui vous soutiennent toujours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-pink-500 font-semibold text-sm uppercase tracking-wide mb-2">
              Inspiration
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              Galerie Saint-Valentin
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Image 1 */}
            <div className="rounded-xl overflow-hidden shadow-md hover-lift transition-smooth">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Vt2DmJxGwVrQP69Hvkbx9w/sandbox/4lDUnLjpFloHSk4iWRvRNP-img-2_1771148738000_na1fn_Y291cGxlLWlsbHVzdHJhdGlvbg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVnQyRG1KeEd3VnJRUDY5SHZrYng5dy9zYW5kYm94LzRsRFVuTGpwRmxvSFNrNGlXUnZSTlAtaW1nLTJfMTc3MTE0ODczODAwMF9uYTFmbl9ZMjkxY0d4bExXbHNiSFZ6ZEhKaGRHbHZiZy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=I2OTBzvIuSFFzCQUxVmeQdBrw8v~DAFDUmmUgxenTUqYlQZQGdDCVUEsegkibwacAe511oOua6lYD7O1Zo7lqvUTLNc~RCimKbcWXdoihrUtNooITknjdgRBqdPYHlsLzMArtogf1qYHNg4mhWHArQMOnI71Ht6taDrqWjAx4GOfj0I0ztSOSAR2AChtFM28IK3SojLxpryNOLApLHhPclqI2ukkULj2IExi9XvPQIUeMM2z2KcZRnq8wlnjuhiCR4El6m7v108cSR2SzitInqBRWek3Jnb9KjuPAn5bzj~cZ99w0hdeL4h60nTe-KSZTg1W7mftWV~XW662~QDMgw__"
                alt="Couple illustration"
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Image 2 */}
            <div className="rounded-xl overflow-hidden shadow-md hover-lift transition-smooth">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/Vt2DmJxGwVrQP69Hvkbx9w/sandbox/4lDUnLjpFloHSk4iWRvRNP-img-3_1771148737000_na1fn_aGVhcnRzLXBhdHRlcm4.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVnQyRG1KeEd3VnJRUDY5SHZrYng5dy9zYW5kYm94LzRsRFVuTGpwRmxvSFNrNGlXUnZSTlAtaW1nLTNfMTc3MTE0ODczNzAwMF9uYTFmbl9hR1ZoY25SekxYQmhkSFJsY200LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=V34PoZhLez5NFi71wkQxCYnbGO4qtDoWSstKSMp8-3OloKEi3x50IgXoOYiSjieXBm8~J13sfyo-1D2v~l3J4eAlP43IWgh~zFgCv8ymL1CXla26UyMBcJGU-m8DZxsSOVHsCeRGuMZj917R1M-KNzxh~huI~6Ph7z3JBhKRqxIf5I612PHCzajHmLlYZGkk3zJA3Oas74ik1yJ4Sznpq7pyeAyYuOyBZH-hoL9OiW7rCG9p5UQ8QYiRKDMDs-ySFkGvATYAxafpMpd9eGAfDfO65Nt4yLmjIshHaETqnvSoBI69~sWyBkD1VIR8I0yNolDQpwMlf8dX0CwTPdosBQ__"
                alt="Hearts pattern"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Special Message Section */}
      <section className="py-20 bg-gradient-to-r from-pink-50 to-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div>
              <p className="text-pink-500 font-semibold text-sm uppercase tracking-wide mb-4">
                Message Spécial
              </p>
              <h2 className="font-accent text-5xl md:text-6xl text-gray-900 mb-6">
                Votre ami Mahadi !
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                En cette belle journée de Saint-Valentin, je vous souhaite à tous une journée remplie 
                d'amour, de joie et de connexions authentiques. Que vous célébriez l'amour romantique, 
                l'amitié sincère ou l'amour familial, sachez que chaque lien que nous créons enrichit 
                notre vie.
              </p>
            </div>

            <div className="flex justify-center gap-2">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-6 h-6 text-pink-500 fill-pink-500 animate-heartBeat"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container text-center space-y-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl mb-4">
              Prêt à Partager l'Amour ?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Envoyez un message spécial à quelqu'un qui compte pour vous
            </p>
          </div>

          <button className="bg-pink-500 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-smooth hover:bg-pink-600 hover-lift">
            Envoyer un Message Maintenant
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
                <span className="font-display text-gray-900">Valentin</span>
              </div>
              <p className="text-gray-600 text-sm">
                Célébrez l'amour sous toutes ses formes
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Liens</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#messages" className="hover:text-pink-500 transition-smooth">Messages</a></li>
                <li><a href="#gallery" className="hover:text-pink-500 transition-smooth">Galerie</a></li>
                <li><a href="#about" className="hover:text-pink-500 transition-smooth">À propos</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
              <p className="text-sm text-gray-600">
                Envoyez-nous vos messages et vos histoires d'amour
              </p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>© 2026 Saint-Valentin pour Étudiants. Fait avec ❤️ par Mahadi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
