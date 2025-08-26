import React, { createContext, useContext, useState, useEffect} from 'react';
import type { ReactNode } from 'react';
import { authService } from '../services/authService';
import type { User, 
    LoginCredentials, 
    RegisterData, 
    ApiError 
} from '../models/index';

interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  register: (userData: RegisterData) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authService.login(credentials);
      if (response.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        setUser(response.user);
        return { success: true };
      }
      return { success: false, message: 'Error en el login' };
    } catch (error) {
      const apiError = error as ApiError;
      return { 
        success: false, 
        message: apiError.message || 'Error en login' 
      };
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      await authService.register(userData);
      return { success: true, message: 'Usuario registrado exitosamente' };
    } catch (error) {
      const apiError = error as ApiError;
      return { 
        success: false, 
        message: apiError.message || 'Error en registro' 
      };
    }
  };

  const logout = (): void => {
    authService.logout();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isAuthenticated: authService.isAuthenticated()
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe usarse en AuthProvider');
  }
  return context;
};