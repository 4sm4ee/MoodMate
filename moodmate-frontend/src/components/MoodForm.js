import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { MdCalendarToday } from 'react-icons/md'; //calendar icon

const MoodForm = ({ moodForm, setMoodForm, handleMoodSubmit, error, theme, setTheme, handleLogout }) => {
  // Fonction pour déterminer la classe de couleur de fond en fonction de l'humeur sélectionnée
  const getMoodBackgroundClass = (moodValue) => {
    if (moodForm.mood !== moodValue) return 'bg-gray-100 dark:bg-gray-700'; // Default background
    switch (moodValue) {
      case 'happy':
        return 'bg-green-400 dark:bg-green-600';
      case 'neutral':
        return 'bg-yellow-400 dark:bg-yellow-600';
      case 'sad':
        return 'bg-blue-400 dark:bg-blue-600';
      default:
        return 'bg-gray-100 dark:bg-gray-700';
    }
  };

  return (
    <div
      style={{
        background: theme === 'light'
          ? 'linear-gradient(135deg, #ffffff 0%, #725ac3 50%, #0a0762 100%)'
          : 'linear-gradient(135deg, #2d3748 0%, #4b5e99 50%, #0a0762 100%)'
      }}
      className="min-h-screen flex flex-col"
    >
      <Navigation isAuthenticated={true} theme={theme} setTheme={setTheme} handleLogout={handleLogout} />
      <div className="flex-grow flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 space-y-6 fade-in">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center justify-center">
              <MdCalendarToday className="mr-2" /> Comment vous sentez-vous aujourd'hui ?
            </h2>
            <input
              type="date"
              value={moodForm.date}
              onChange={(e) => setMoodForm((prev) => ({ ...prev, date: e.target.value }))}
              className="mt-2 w-full max-w-xs mx-auto p-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray Got to finish this part of the response...-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 date-input-focus"
              required
            />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">Choisissez votre humeur</h3>
            <div className="flex justify-around">
              <label className="flex flex-col items-center cursor-pointer">
                <input
                  type="radio"
                  name="mood"
                  value="happy"
                  checked={moodForm.mood === 'happy'}
                  onChange={(e) => setMoodForm((prev) => ({ ...prev, mood: e.target.value }))}
                  className="hidden"
                />
                <div
                  className={`w-20 h-20 rounded-lg flex items-center justify-center mood-card transition-colors duration-300 ${getMoodBackgroundClass('happy')}`}
                >
                  😊
                </div>
                <span className="text-gray-600 dark:text-gray-300 mt-2">Heureux</span>
              </label>
              <label className="flex flex-col items-center cursor-pointer">
                <input
                  type="radio"
                  name="mood"
                  value="neutral"
                  checked={moodForm.mood === 'neutral'}
                  onChange={(e) => setMoodForm((prev) => ({ ...prev, mood: e.target.value }))}
                  className="hidden"
                />
                <div
                  className={`w-20 h-20 rounded-lg flex items-center justify-center mood-card transition-colors duration-300 ${getMoodBackgroundClass('neutral')}`}
                >
                  😐
                </div>
                <span className="text-gray-600 dark:text-gray-300 mt-2">Neutre</span>
              </label>
              <label className="flex flex-col items-center cursor-pointer">
                <input
                  type="radio"
                  name="mood"
                  value="sad"
                  checked={moodForm.mood === 'sad'}
                  onChange={(e) => setMoodForm((prev) => ({ ...prev, mood: e.target.value }))}
                  className="hidden"
                />
                <div
                  className={`w-20 h-20 rounded-lg flex items-center justify-center mood-card transition-colors duration-300 ${getMoodBackgroundClass('sad')}`}
                >
                  😢
                </div>
                <span className="text-gray-600 dark:text-gray-300 mt-2">Triste</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Journal personnel (optionnel)
            </label>
            <textarea
              placeholder="Décrivez votre journée, vos sentiments, vos pensées..."
              value={moodForm.note}
              onChange={(e) => setMoodForm((prev) => ({ ...prev, note: e.target.value }))}
              className="w-full p-3 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows="4"
            />
          </div>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button
            type="submit"
            onClick={(e) => {
              e.target.classList.add('pulse');
              handleMoodSubmit(e);
            }}
            className="w-full p-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center"
          >
            <MdCalendarToday className="mr-2" /> Enregistrer mon humeur
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MoodForm;