import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';

const LoginForm = ({ formData, setFormData, handleLogin, error, theme, setTheme, handleLogout }) => (
  <div className="min-h-screen flex flex-col">
    <Navigation isAuthenticated={false} theme={theme} setTheme={setTheme} handleLogout={handleLogout} />
    <div className="flex-grow flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg space-y-6"
      >
        <h2 className="text-3xl font-bold text-center font-nunito" style={{ color: '#090468' }}>
          Welcome Back!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-center font-nunito">
          Please enter your detail
        </p>
        {error && <p className="text-red-500 text-center">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
          className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          className="w-full p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700"
        >
          Sign In
        </button>
        <Link
          to="/register"
          className="block text-center text-blue-500 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
        >
          Don't have an account? Sign Up
        </Link>
      </form>
    </div>
  </div>
);

export default LoginForm;