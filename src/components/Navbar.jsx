import React, { useState, useEffect } from 'react';
import assets from '../assets/assets';
import ThemeToggleBtn from './ThemeToggleBtn';

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : 'auto';
  }, [sidebarOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 dark:bg-gray-900/70 backdrop-blur-md py-3 px-6 flex items-center justify-between">
      <img
        src={theme === 'dark' ? assets.logo_dark : assets.logo}
        alt="Company Logo"
        className="w-24 sm:w-28"
      />

      <div className="hidden sm:flex gap-6 text-gray-800 dark:text-white text-sm font-medium">
        {['home', 'services', 'our-work', 'contact-us'].map((section) => (
          <a
            key={section}
            href={`#${section}`}
            className="hover:border-b focus:outline-none focus:border-b-2 focus:border-primary"
          >
            {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <a
          href="#contact-us"
          className="hidden sm:flex items-center gap-1 bg-primary text-white px-4 py-2 rounded-full text-sm hover:scale-105 transition"
        >
          Connect
          <img src={assets.arrow_icon} alt="Arrow Icon" width={12} />
        </a>
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
      </div>

      <img
        src={sidebarOpen ? assets.close_icon : theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon}
        alt={sidebarOpen ? "Close Menu" : "Open Menu"}
        className="w-7 sm:hidden cursor-pointer"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!sidebarOpen}
        className={`fixed top-0 right-0 h-full w-64 bg-primary text-white transform ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50 flex flex-col gap-5 px-5 pt-20 sm:hidden`}
      >
        <img
          src={assets.close_icon}
          alt="Close Menu"
          className="w-5 absolute top-4 right-4 cursor-pointer"
          onClick={() => setSidebarOpen(false)}
        />

        {['home', 'services', 'our-work', 'contact-us'].map((section) => (
          <a key={section} href={`#${section}`} onClick={() => setSidebarOpen(false)}>
            {section.charAt(0).toUpperCase() + section.slice(1).replace('-', ' ')}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
