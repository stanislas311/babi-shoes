import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const Home = () => {
  const featuredProducts = products.filter(product => product.featured).slice(0, 6);

  const categoryIcons = {
    "T-shirts / Polos": "👕",
    "Pantalons / Jeans": "👖",
    "Robes / Jupes": "👗",
    "Vestes / Manteaux": "🧥",
    "Chaussures": "👟",
    "Accessoires": "👜",
    "Sous-vêtements / Basics": "👕"
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient street-pattern bg-gray-800"></div>
        <div className="relative z-20 text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-black mb-6 animate-slide-up">
            BABI'SHOES
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Streetwear & Chaussures de Qualité
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Découvrez notre collection exclusive de vêtements streetwear et chaussures pour un style urbain authentique
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <Link
              to="/catalogue"
              className="btn-primary text-lg px-8 py-4"
            >
              Découvrir la collection
            </Link>
            <a
              href="https://wa.me/2250718320443"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-gray-900"
            >
              Contacter via WhatsApp
            </a>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Produits Vedettes
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Découvrez notre sélection de produits tendance, choisis pour leur qualité et leur style unique
            </p>
          </div>
          
          <div className="grid-products">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/catalogue"
              className="btn-secondary text-lg"
            >
              Voir tous les produits
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white dark:bg-primary-800">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Parcourir par Catégorie
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Trouvez exactement ce que vous cherchez dans nos catégories organisées
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/catalogue?category=${encodeURIComponent(category)}`}
                className="group"
              >
                <div className="bg-gray-50 dark:bg-primary-700 rounded-xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {categoryIcons[category]}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {category}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50 dark:bg-primary-900">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Qualité Premium
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tous nos produits sont sélectionnés pour leur qualité et leur durabilité
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Livraison Rapide
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Livraison rapide et fiable dans toute la Côte d'Ivoire
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Support 24/7
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Support client disponible via WhatsApp pour toutes vos questions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-accent-600 text-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              Restez Informé
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Inscrivez-vous à notre newsletter pour recevoir les dernières nouveautés et offres exclusives
            </p>
            <a
              href="https://wa.me/2250718320443?text=Bonjour, je souhaite m'inscrire à votre newsletter."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-accent-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              S'inscrire via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
