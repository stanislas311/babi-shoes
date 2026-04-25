import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;

    let message = 'Bonjour, je souhaite commander :\n\n';
    
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `   Taille : ${item.selectedSize}\n`;
      message += `   Couleur : ${item.selectedColor}\n`;
      message += `   Quantité : ${item.quantity}\n`;
      message += `   Prix unitaire : ${new Intl.NumberFormat('fr-FR').format(item.price)} FCFA\n`;
      message += `   Sous-total : ${new Intl.NumberFormat('fr-FR').format(item.price * item.quantity)} FCFA\n\n`;
    });

    message += `Total estimé : ${new Intl.NumberFormat('fr-FR').format(getCartTotal())} FCFA\n\n`;
    message += 'Merci de me confirmer la disponibilité.';

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/2250718320443?text=${encodedMessage}`, '_blank');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="container py-8">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-200 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Votre panier est vide
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Découvrez notre collection et ajoutez des produits à votre panier
          </p>
          <Link to="/catalogue" className="btn-secondary">
            Parcourir le catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Mon Panier ({cart.length} article{cart.length > 1 ? 's' : ''})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg overflow-hidden">
            {cart.map((item, index) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className={`p-6 ${index !== cart.length - 1 ? 'border-b border-gray-200 dark:border-primary-700' : ''}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Product Image */}
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {item.category}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Taille: <span className="font-medium">{item.selectedSize}</span>
                          </span>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            Couleur: <span className="font-medium">{item.selectedColor}</span>
                          </span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="text-red-500 hover:text-red-600 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>

                    {/* Quantity and Price */}
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-gray-300 dark:border-primary-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-primary-700 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-gray-300 dark:border-primary-600 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-primary-700 transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {formatPrice(item.price)} FCFA × {item.quantity}
                        </p>
                        <p className="text-lg font-semibold text-accent-600 dark:text-accent-400">
                          {formatPrice(item.price * item.quantity)} FCFA
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart Button */}
            <div className="p-6 border-t border-gray-200 dark:border-primary-700">
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-600 transition-colors text-sm font-medium"
              >
                Vider le panier
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Résumé de la commande
            </h2>

            {/* Order Details */}
            <div className="space-y-3 mb-6">
              {cart.map((item) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatPrice(item.price * item.quantity)} FCFA
                  </span>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 dark:border-primary-700 pt-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  Total
                </span>
                <span className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                  {formatPrice(getCartTotal())} FCFA
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Frais de livraison non inclus
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <span>Commander via WhatsApp</span>
              </button>

              <Link
                to="/catalogue"
                className="w-full btn-outline text-center block"
              >
                Continuer mes achats
              </Link>
            </div>

            {/* Security Note */}
            <div className="mt-6 p-4 bg-gray-50 dark:bg-primary-700 rounded-lg">
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Paiement sécurisé via WhatsApp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
