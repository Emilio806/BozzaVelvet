import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#40101f] px-6 py-6 text-white md:px-16 lg:px-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-bozza text-2xl">
          BozzaVelvet
        </span>

        <div className="flex flex-col gap-2 font-menu text-sm text-white/80 sm:flex-row sm:gap-6">
          <Link to="/terminos" className="hover:text-white">
            Términos y condiciones
          </Link>

          <Link to="/privacidad" className="hover:text-white">
            Aviso de privacidad
          </Link>
        </div>
      </div>

      <div className="mt-4 border-t border-white/20 pt-4">
        <p className="font-menu text-xs text-white/60">
          © {new Date().getFullYear()} BozzaVelvet. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}