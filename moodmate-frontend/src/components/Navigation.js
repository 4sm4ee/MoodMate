import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = ({ isAuthenticated, setTheme, theme, handleLogout }) => {
  const location = useLocation();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-transparent">
      <div className="flex items-center">
        <img src="/MoodMateLogo.png" alt="MoodMate Logo" className="h-[100px]" />
      </div>
      <div className="flex items-center space-x-6">
        <Link
          to="/"
          className={`text-white hover:text-gray-300 ${location.pathname === '/' ? 'font-bold' : ''}`}
        >
          Accueil
        </Link>
        {isAuthenticated ? (
          <>
            <Link
              to="/dashboard"
              className={`text-white hover:text-gray-300 ${location.pathname === '/dashboard' ? 'font-bold' : ''}`}
            >
              Mes humeurs
            </Link>
            <Link
              to="/mood"
              className={`text-white hover:text-gray-300 ${location.pathname === '/mood' ? 'font-bold' : ''}`}
            >
              Nouvelle entrée
            </Link>
            <Link
              to="/about"
              className={`text-white hover:text-gray-300 ${location.pathname === '/about' ? 'font-bold' : ''}`}
            >
              À propos
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className={`text-white hover:text-gray-300 ${location.pathname === '/login' ? 'font-bold' : ''}`}
          >
            Compte
          </Link>
        )}
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          {theme === 'light' ? 'SOMBRE' : 'CLAIR'}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;