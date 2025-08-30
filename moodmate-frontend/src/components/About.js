import React from 'react';
import Navigation from './Navigation';

const About = ({ theme, setTheme, handleLogout }) => (
  <div className="min-h-screen flex flex-col">
    <Navigation isAuthenticated={true} theme={theme} setTheme={setTheme} handleLogout={handleLogout} />
    <div className="flex-grow max-w-4xl mx-auto px-6 py-8">
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">About MoodMate</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          MoodMate helps you track your emotions and stay motivated with daily tips.
        </p>
      </div>
    </div>
  </div>
);

export default About;