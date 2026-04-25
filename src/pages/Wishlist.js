import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { user } = useAuth();
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    const firstSize = product.sizes[0];
    const firstColor = product.colors[0];
    addToCart(product, firstSize, firstColor, 1);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  if (!user) {
    return (
      <div className="container py-8">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-200 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Connectez-vous pour voir votre wishlist
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Vous devez être connecté pour sauvegarder vos produits favoris
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login" className="btn-primary">
              Se connecter
            </Link>
            <Link to="/signup" className="btn-outline">
              Créer un compte
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Ma Wishlist
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {wishlist.length} produit{wishlist.length > 1 ? 's' : ''} sauvegardé{wishlist.length > 1 ? 's' : ''}
          </p>
        </div>
        
        {wishlist.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-red-500 hover:text-red-600 transition-colors text-sm font-medium"
          >
            Vider la wishlist
          </button>
        )}
      </div>

      {wishlist.length > 0 ? (
        <>
          {/* Grid View */}
          <div className="grid-products mb-8">
            {wishlist.map((product) => (
              <div key={product.id} className="card group relative">
                {/* Product Image */}
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Quick Actions Overlay */}
                <div className="absolute top-3 right-3 flex flex-col space-y-2">
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="w-10 h-10 bg-white dark:bg-primary-700 rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300"
                  >
                    <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {product.category}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-accent-600 dark:text-accent-400">
                      {formatPrice(product.price)} FCFA
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {product.sizes.length} tailles
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {product.colors.length} couleurs
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 btn-primary text-sm py-2"
                    >
                      Ajouter au panier
                    </button>
                    <a
                      href={`https://wa.me/2250718320443?text=${encodeURIComponent(
                        `Bonjour, je souhaite commander : ${product.name} | Prix : ${formatPrice(product.price)} FCFA`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-green-500 text-white rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total de la wishlist
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {wishlist.length} produit{wishlist.length > 1 ? 's' : ''}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                  {formatPrice(wishlist.reduce((total, product) => total + product.price, 0))} FCFA
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Si vous ajoutez tout au panier
                </p>
              </div>
            </div>
            
            <div className="mt-6 flex space-x-4">
              <button
                onClick={() => {
                  wishlist.forEach(product => handleAddToCart(product));
                }}
                className="flex-1 btn-primary"
              >
                Ajouter tout au panier
              </button>
              <Link to="/catalogue" className="flex-1 btn-outline text-center">
                Continuer mes achats
              </Link>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-200 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Votre wishlist est vide
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Ajoutez des produits à votre wishlist pour les retrouver facilement
          </p>
          <Link to="/catalogue" className="btn-secondary">
            Parcourir le catalogue
          </Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
