
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User } from '../types';
import { mockUser } from '../data/db';

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  updateUserProgress: (lessonId: string, xp: number) => void; // New method to update user progress
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (userData: User) => {
    // In a real app, this would involve an API call
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  // New function to update user's progress and XP
  const updateUserProgress = (lessonId: string, xpGained: number) => {
    setUser(prevUser => {
      if (!prevUser) return null; // Should not happen if user is logged in
      return {
        ...prevUser,
        progress: {
          ...prevUser.progress,
          [lessonId]: true, // Mark lesson as completed
        },
        xp: prevUser.xp + xpGained, // Add XP gained from the lesson
      };
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUserProgress }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};