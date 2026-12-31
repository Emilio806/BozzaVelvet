import { useState } from "react";
import { Link } from "react-router-dom";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="relative flex items-center justify-between px-20 py-4 max-lg:px-8 sm:max-lg:px-12">
        <div className="flex items-center">
          <img
            src="/images/logo_sin_letras.png"
            alt="Logo"
            className="h-20 w-20 max-lg:h-16 max-lg:w-16"
          />
          <span className="font-bozza text-2xl font-medium tracking-wide text-white md:text-3xl">
            BozzaVelvet
          </span>
        </div>
        <nav className="hidden gap-8 font-menu text-sm font-medium tracking-wider text-white/90 lg:flex">
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/portafolio">Portafolio</Link>
          <Link to="/industrias">Industrias</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        {/* Botón para celular y tablet */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-3xl text-white lg:hidden"
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
        >
          ☰
        </button>
        {/* Menú desplegable */}
        {menuOpen && (
          <nav className="absolute right-8 top-full z-20 flex min-w-48 flex-col gap-4 bg-black/80 p-5 font-menu text-sm font-medium tracking-wider text-white sm:right-12 lg:hidden">
            <Link onClick={() => setMenuOpen(false)} to="/nosotros">
              Nosotros
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/portafolio">
              Portafolio
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/industrias">
              Industrias
            </Link>

            <Link onClick={() => setMenuOpen(false)} to="/contacto">
              Contacto
            </Link>
          </nav>
        )}
      </div>
    </>
  );
}
