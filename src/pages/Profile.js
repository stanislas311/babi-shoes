import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const { wishlist, getWishlistCount } = useWishlist();
  const { getCartCount } = useCart();
  const [activeTab, setActiveTab] = useState('profile');

  // Mock order history
  const orderHistory = [
    {
      id: 'CMD001',
      date: '2024-01-15',
      status: 'Livrée',
      total: 25000,
      items: [
        { name: 'T-Shirt Streetwear Premium', quantity: 2, price: 8500 },
        { name: 'Jean Skinny Fit Urban', quantity: 1, price: 15000 }
      ]
    },
    {
      id: 'CMD002',
      date: '2024-01-10',
      status: 'En cours',
      total: 28000,
      items: [
        { name: 'Baskets High-Top Premium', quantity: 1, price: 28000 }
      ]
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Livrée':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'En cours':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Annulée':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  if (!user) {
    return (
      <div className="container py-8">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-200 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Connectez-vous pour accéder à votre profil
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Vous devez être connecté pour voir votre profil et vos commandes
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
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Mon Profil
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6">
            {/* User Info */}
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">
                  {user.email?.charAt(0).toUpperCase()}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {user.email}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Membre depuis {formatDate(user.created_at || '2024-01-01')}
              </p>
            </div>

            {/* Navigation Tabs */}
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-accent-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-primary-700'
                }`}
              >
                Informations personnelles
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-accent-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-primary-700'
                }`}
              >
                Historique des commandes
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-accent-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-primary-700'
                }`}
              >
                Paramètres
              </button>
              <Link
                to="/wishlist"
                className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-primary-700 rounded-lg transition-colors"
              >
                Ma Wishlist ({getWishlistCount()})
              </Link>
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                Déconnexion
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Informations personnelles
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    defaultValue={user.user_metadata?.full_name || ''}
                    className="input-field"
                    placeholder="Votre nom"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="input-field opacity-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    defaultValue={user.user_metadata?.phone || ''}
                    className="input-field"
                    placeholder="+225 XX XX XX XX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Adresse
                  </label>
                  <input
                    type="text"
                    defaultValue={user.user_metadata?.address || ''}
                    className="input-field"
                    placeholder="Votre adresse"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button className="btn-primary">
                  Enregistrer les modifications
                </button>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Historique des commandes
              </h2>
              
              {orderHistory.length > 0 ? (
                orderHistory.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Commande #{order.id}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {formatDate(order.date)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <p className="text-lg font-semibold text-accent-600 dark:text-accent-400 mt-2">
                          {formatPrice(order.total)} FCFA
                        </p>
                      </div>
                    </div>
                    
                    <div className="border-t border-gray-200 dark:border-primary-700 pt-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Articles commandés
                      </h4>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              {item.name} × {item.quantity}
                            </span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {formatPrice(item.price * item.quantity)} FCFA
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex space-x-3">
                      <button className="btn-outline text-sm">
                        Voir les détails
                      </button>
                      <a
                        href="https://wa.me/2250718320443"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
                      >
                        Contacter le support
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-8 text-center">
                  <div className="w-16 h-16 bg-gray-200 dark:bg-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Aucune commande
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Vous n'avez pas encore passé de commande
                  </p>
                  <Link to="/catalogue" className="btn-secondary">
                        Parcourir le catalogue
                  </Link>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white dark:bg-primary-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Paramètres du compte
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">
                    Notifications
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Recevoir les promotions par email
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Notifications de suivi de commande
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300 rounded"
                      />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Newsletter mensuelle
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-4">
                    Sécurité
                  </h3>
                  <div className="space-y-3">
                    <button className="btn-outline">
                      Changer le mot de passe
                    </button>
                    <button className="btn-outline text-red-600 dark:text-red-400 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20">
                      Supprimer mon compte
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
