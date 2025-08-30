import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navigation from './components/Navigation';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import MoodForm from './components/MoodForm';
import Dashboard from './components/Dashboard';
import About from './components/About';
import Home from './components/Home';
import Footer from './components/Footer';
import './App.css';

const AppContent = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [moods, setMoods] = useState([]);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [moodForm, setMoodForm] = useState({ date: '', mood: 'happy', note: '' });
  const [error, setError] = useState('');
  const [tip, setTip] = useState('Prenez une marche de 10 minutes');

  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    if (token) {
      axios
        .get('http://localhost:8000/api/moods', {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(response => {
          setMoods(response.data);
        })
        .catch(err => {
          localStorage.removeItem('token');
          setToken('');
          setError('Session expirée. Veuillez vous reconnecter.');
          navigate('/login');
        });
    }
    axios
      .get('http://localhost:8000/api/tips/random')
      .then(response => setTip(response.data))
      .catch(() => setTip('Prenez une marche de 10 minutes'));
  }, [token, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/api/login', {
        email: formData.email,
        password: formData.password,
      });
      setToken(response.data.token);
      setUser(response.data.user);
      localStorage.setItem('token', response.data.token);
      setError('');
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Échec de la connexion');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/api/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      setToken(response.data.token);
      setUser(response.data.user);
      localStorage.setItem('token', response.data.token);
      setError('');
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Échec de l\'inscription');
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:8000/api/logout', {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      localStorage.removeItem('token');
      setToken('');
      setUser(null);
      setError('');
      navigate('/login');
    } catch (error) {
      setError('Échec de la déconnexion');
    }
  };

  const handleMoodSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/api/moods', moodForm, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMoods([...moods, response.data]);
      setMoodForm({ date: '', mood: 'happy', note: '' });
      setError('');
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Échec de l\'enregistrement de l\'humeur');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Routes>
        <Route
          path="/"
          element={<Home theme={theme} setTheme={setTheme} handleLogout={handleLogout} />}
        />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/dashboard" />
            ) : (
              <>
                <LoginForm
                  formData={formData}
                  setFormData={setFormData}
                  handleLogin={handleLogin}
                  error={error}
                  theme={theme}
                  setTheme={setTheme}
                  handleLogout={handleLogout}
                />
                <Footer />
              </>
            )
          }
        />
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/dashboard" />
            ) : (
              <>
                <RegisterForm
                  formData={formData}
                  setFormData={setFormData}
                  handleRegister={handleRegister}
                  error={error}
                  theme={theme}
                  setTheme={setTheme}
                  handleLogout={handleLogout}
                />
                <Footer />
              </>
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            user ? (
              <>
                <Dashboard
                  moods={moods}
                  tip={tip}
                  theme={theme}
                  setTheme={setTheme}
                  handleLogout={handleLogout}
                />
                <Footer />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/mood"
          element={
            user ? (
              <>
                <MoodForm
                  moodForm={moodForm}
                  setMoodForm={setMoodForm}
                  handleMoodSubmit={handleMoodSubmit}
                  error={error}
                  theme={theme}
                  setTheme={setTheme}
                  handleLogout={handleLogout}
                />
                <Footer />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/about"
          element={
            <>
              <About theme={theme} setTheme={setTheme} handleLogout={handleLogout} />
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;