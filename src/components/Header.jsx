import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";

export function Header() {
  const { pathname } = useLocation();

  const heroTexts = {
    "/": "Diseño y Modelado MEP",
    "/nosotros": "Conoce nuestro estudio",
    "/portafolio": "Nuestros proyectos",
    "/industrias": "Soluciones para cada industria",
    "/contacto": "Hablemos de tu proyecto",
  };

  const subtitle = heroTexts[pathname] || "Diseño y Modelado MEP";

  return (
    <header className="relative h-[65vh] min-h-120 overflow-hidden">
      <img
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        src="/images/modelado2.jpeg"
        alt="Fondo"
      />
      <div className="absolute inset-0 z-0 bg-black/25"></div>
      <div className="relative z-20">
        <Navbar />
      </div>
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="px-25 max-lg:px-12 max-md:px-8">
          <h1 className="font-bozza text-5xl font-light leading-tight text-white md:text-6xl lg:text-7xl">
            BozzaVelvet
          </h1>
          <p className="mt-2 font-menu text-base font-light uppercase tracking-widest text-white/90 sm:text-lg md:text-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </header>
  );
}
