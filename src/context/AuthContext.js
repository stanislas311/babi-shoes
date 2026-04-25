import React, { createContext, useContext, useState, useEffect } from 'react';

// Mode développement - pas de vraie authentification Supabase
const supabase = null;

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Mode démo - pas de vraie authentification
  useEffect(() => {
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulation de connexion réussie
    const mockUser = {
      id: 'demo-user',
      email: email,
      user_metadata: { full_name: 'Utilisateur Démo' },
      created_at: new Date().toISOString()
    };
    setUser(mockUser);
    return { data: { user: mockUser }, error: null };
  };

  const signup = async (email, password) => {
    // Simulation d'inscription réussie
    const mockUser = {
      id: 'demo-user',
      email: email,
      user_metadata: { full_name: 'Nouveau Utilisateur' },
      created_at: new Date().toISOString()
    };
    setUser(mockUser);
    return { data: { user: mockUser }, error: null };
  };

  const logout = async () => {
    setUser(null);
    return { error: null };
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, supabase }}>
      {children}
    </AuthContext.Provider>
  );
};
