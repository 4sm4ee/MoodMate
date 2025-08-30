import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { MdFavorite, MdBook, MdBarChart, MdTrendingUp, MdSecurity, MdPhoneAndroid } from 'react-icons/md';

const Home = ({ theme, setTheme, handleLogout }) => (
  <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-[#725ac3] to-[#0a0762] dark:from-[#2d3748] dark:via-[#4b5e99] dark:to-[#0a0762]">
    <Navigation isAuthenticated={false} theme={theme} setTheme={setTheme} handleLogout={handleLogout} />

    {/* Section 1: Welcome Message */}
    <div className="flex-grow flex items-center justify-center px-6 py-8 text-center">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-lg shadow-lg max-w-4xl home-welcome fade-in">
        <h2 className="text-5xl font-bold text-gray-900 dark:text-white font-nunito mb-4">
          Bienvenue sur MoodMate
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          Votre compagnon personnel pour suivre et améliorer votre bien-être mental. Prenez quelques minutes
          chaque jour pour observer vos émotions et cultivez une meilleure connaissance de vous-même.
        </p>
      </div>
    </div>

    {/* Section 2: Why Use MoodMate */}
    <div className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12 font-nunito">
          Pourquoi utiliser MoodMate ?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1: Suivi d'humeur */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdFavorite className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Suivi d'humeur</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Enregistrez facilement votre état émotionnel quotidien avec des émojis expressifs.
            </p>
          </div>

          {/* Card 2: Journal personnel */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdBook className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Journal personnel</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Ajoutez des notes libres pour documenter vos pensées et expériences.
            </p>
          </div>

          {/* Card 3: Visualisations */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdBarChart className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Visualisations</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Analysez l'évolution de vos humeurs avec des graphiques interactifs.
            </p>
          </div>

          {/* Card 4: Progression */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdTrendingUp className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Progression</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Suivez votre bien-être mental dans le temps et identifiez les tendances.
            </p>
          </div>

          {/* Card 5: Privé & sécurisé */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdSecurity className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Privé & sécurisé</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Vos données personnelles sont protégées et restent privées.
            </p>
          </div>

          {/* Card 6: Responsive */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center home-card fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="w-16 h-16 bg-[#6b46c1] rounded-full flex items-center justify-center mx-auto mb-4 icon-container">
              <MdPhoneAndroid className="text-white text-3xl" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Responsive</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Utilisez MoodMate sur tous vos appareils, mobile, tablette ou ordinateur.
            </p>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
);

export default Home;