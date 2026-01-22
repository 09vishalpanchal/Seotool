import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, PlanType } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  upgradePlan: (plan: PlanType) => Promise<void>;
  recordAuditUsage: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = authService.getCurrentUser();
    if (storedUser) setUser(storedUser);
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    const user = await authService.login(email, pass);
    setUser(user);
  };

  const register = async (name: string, email: string, pass: string) => {
    const user = await authService.register(name, email, pass);
    // Auto login after register
    localStorage.setItem('seo_nexus_current_user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const upgradePlan = async (plan: PlanType) => {
    if (!user) return;
    const updatedUser = await authService.updateSubscription(user.id, plan);
    setUser(updatedUser);
  };

  const recordAuditUsage = async () => {
    if (!user) return;
    const updatedUser = await authService.incrementAuditUsage(user.id);
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, upgradePlan, recordAuditUsage }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
