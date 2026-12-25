
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockUser } from '../data/db';
import Button from '../components/Button';
import { MathIcon, PhysicsIcon, StarIcon } from '../components/Icons';

const LoginScreen: React.FC = () => {
  const { login } = useAuth();

  const handleLogin = () => {
    login(mockUser);
  };

  return (
    <div className="flex flex-col h-screen justify-between p-8 text-center bg-white">
      <div className="flex-grow flex flex-col justify-center items-center">
        <div className="relative mb-8">
            <h1 className="text-5xl font-extrabold text-neutral-text tracking-tighter">Spark Edu</h1>
            <StarIcon className="absolute -top-4 -right-8 text-yellow-400 w-10 h-10 transform rotate-12" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-secondary rounded-full -z-10 blur-3xl opacity-50"></div>
        </div>
        <p className="text-lg text-neutral-text_muted mb-12 max-w-sm">
          Unlock your potential in math and physics through interactive, bite-sized lessons.
        </p>
        <div className="w-full max-w-xs">
            <Button onClick={handleLogin}>
                Start Learning
            </Button>
        </div>
      </div>
       <p className="text-xs text-neutral-text_muted">
        This is a demo experience. Click "Start Learning" to enter as a sample student.
      </p>
    </div>
  );
};

export default LoginScreen;