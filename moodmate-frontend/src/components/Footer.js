import React from 'react';

const Footer = () => (
  <footer className="bg-gray-100 dark:bg-gray-900 py-4 text-center">
    <p className="text-gray-600 dark:text-gray-300">
      &copy; {new Date().getFullYear()} MoodMate. Tous droits réservés.
    </p>
  </footer>
);

export default Footer;