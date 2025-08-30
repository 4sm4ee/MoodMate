import React from 'react';
import Navigation from './Navigation';
import MoodChart from './MoodChart';
import { MdFormatQuote } from 'react-icons/md'; // Import the quote icon

const Dashboard = ({ moods, tip, theme, setTheme, handleLogout }) => {
  const moodEmojis = {
    happy: '😊',
    neutral: '😐',
    sad: '😢',
  };

  const moodColors = {
    happy: 'bg-green-100 text-green-800',
    neutral: 'bg-blue-100 text-blue-800',
    sad: 'bg-red-100 text-red-800',
  };

  const quote = {
    text: tip || "Prenez soin de votre corps. C'est le seul endroit où vous devez vivre.",
    author: "Asmae atidi & Aya kholti",
  };

  return (
    <div
      style={{ background: 'linear-gradient(135deg, #ffffff 0%, #725ac3 50%, #0a0762 100%)' }}
      className="min-h-screen flex flex-col bg-gradient-to-br from-[#725ac3] to-[#0a0762] dark:from-[#2d3748] dark:via-[#4b5e99] dark:to-[#0a0762]"
    >
      <Navigation isAuthenticated={true} theme={theme} setTheme={setTheme} handleLogout={handleLogout} />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-3xl font-bold text-white mb-4 font-nunito">Mes Humeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Mood List Section */}
          <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg slide-in-left">
            <ul className="space-y-2">
              {moods.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-300">Aucune humeur enregistrée pour le moment.</p>
              ) : (
                moods.map(mood => (
                  <li key={mood.id} className="flex items-start space-x-2 text-gray-900 dark:text-white">
                    <span className="text-2xl">{moodEmojis[mood.mood] || '😐'}</span>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold text-sm">
                          {new Date(mood.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${moodColors[mood.mood]}`}>
                          {mood.mood.charAt(0).toUpperCase() + mood.mood.slice(1)}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{mood.note}</p>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* Quote and Chart Section */}
          <div className="space-y-4 slide-in-right">
            <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg shadow-lg flex items-center">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white mr-2 rotate-on-hover">
                <MdFormatQuote className="text-2xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm text-gray-700 dark:text-gray-200 mb-1">Citation du jour</h3>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{quote.text}</p>
                <p className="text-right text-sm text-gray-500 dark:text-gray-400 italic mt-1">— {quote.author}</p>
              </div>
            </div>
            <div className="p-4 bg-purple-100 dark:bg-purple-900 rounded-lg shadow-lg">
              <MoodChart moods={moods} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;