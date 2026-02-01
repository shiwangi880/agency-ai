import React, { useEffect } from 'react';
import assets from '../assets/assets';

const ThemeToggleBtn = ({ theme, setTheme }) => {
  const handleToggle = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, [setTheme]);

  return (
    <button onClick={handleToggle} aria-label='Toggle theme' title='Toggle theme'>
      <img
        src={theme === 'dark' ? assets.sun_icon : assets.moon_icon}
        alt='Toggle Theme'
        className='w-8 h-8 p-1.5 border border-gray-400 rounded-full hover:scale-105 transition'
      />
    </button>
  );
};

export default ThemeToggleBtn;
