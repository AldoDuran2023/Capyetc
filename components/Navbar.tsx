import React, { useState, useEffect } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Sincronizar el estado con la clase 'dark' en el elemento HTML
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const navLinks = [
    { name: "Inicio", href: "#/" },
    { name: "Servicios", href: "#/servicios" },
    { name: "Portafolio", href: "#/portafolio" },
    { name: "Contacto", href: "#/contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 dark:border-white/10 glass-nav transition-all duration-300">
      <div className="px-4 md:px-10 py-3 max-w-7xl mx-auto flex items-center justify-between">
        <a href="#/" className="flex items-center gap-3">
          <div className="size-9 flex items-center justify-center rounded-lg text-white shadow-lg shadow-primary/30">
            <img src="./images/capytecSF.png" alt="" />
          </div>
          <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight font-display">
            Capitec
          </h2>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white text-sm font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center size-10 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-black/10 dark:hover:bg-white/10 transition-all active:scale-95"
            aria-label="Cambiar tema"
          >
            <span
              className={`material-symbols-outlined transition-transform duration-500 ${
                isDark ? "rotate-0" : "rotate-[360deg]"
              }`}
            >
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>

          <a
            href="#/contacto"
            className="hidden sm:flex cursor-pointer items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-primary-dark transition-all text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/20"
          >
            Cotizar Ahora
          </a>

          <button
            className="md:hidden text-slate-900 dark:text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-background-dark/95 backdrop-blur-xl border-b border-black/5 dark:border-white/10 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-900 dark:text-slate-100 text-lg font-bold border-b border-black/5 dark:border-white/5 pb-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#/contacto"
            className="flex items-center justify-center rounded-lg h-12 bg-primary text-white font-bold"
            onClick={() => setIsOpen(false)}
          >
            Cotizar Ahora
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
