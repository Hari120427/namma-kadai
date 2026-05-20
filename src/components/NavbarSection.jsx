import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export const NavbarSection = () => {
  const [dark, setDark] = useState(window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="sticky top-0 z-50 drop-shadow-2xl">
      <nav className="bg-white dark:bg-slate-900 text-blue-700 font-bold dark:text-green-600 p-4 flex justify-between items-center">

        <Link to="/">
          <span className="text-xl lg:text-3xl cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95">
            🛍️ Namma Kadai
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10 text-lg lg:text-2xl ml-auto mr-6">
          <Link to="/" className="hover:text-black transition-colors duration-200 dark:hover:text-blue-500">Home</Link>
          <Link to="/products" className="hover:text-black transition-colors duration-300 dark:hover:text-blue-500">Products</Link>
          <Link to="/about" className="hover:text-black transition-colors duration-300 dark:hover:text-blue-500">About</Link>
          <Link to="/contact" className="hover:text-black transition-colors duration-300 dark:hover:text-blue-500">Contact</Link>
        </div>

        {/* Hamburger */}
        <div className="md:hidden text-black dark:text-white text-2xl ml-auto mr-6">
          <span className="cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </span>
        </div>

        <button onClick={() => setDark(!dark)} className="text-2xl">
          {dark ? "☀️" : "🌙"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-10" onClick={() => setMenuOpen(false)} />
          <div className="relative z-20 md:hidden bg-white dark:bg-slate-900 text-blue-700 dark:text-green-600 font-bold flex flex-col items-center gap-6 py-6 text-xl">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
           <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        </>
      )}
    </div>
  );
};