import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };


    window.addEventListener("scroll", handleScroll);


    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);


  const closeMenu = () => {
    setOpen(false);
  };


  const linkClass = `
    transition
    text-blue-950
    hover:text-blue-600
  `;


  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${
          scrolled
            ? "bg-white/90 backdrop-blur shadow-sm border-b"
            : "bg-transparent"
        }
      `}
    >

      <nav className="max-w-7xl mx-auto px-6 py-3">

        <div className="flex items-center justify-between">


          <a
          href="#inicio"
          className="
            text-xl font-bold text-blue-950 transition
          "
          onClick={closeMenu}
        >
          Automation Lab
        </a>



          <button
            className="
              md:hidden text-blue-950 transition
            "
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>



          <div className="hidden md:flex gap-6">

            <a
              href="#inicio"
              className={linkClass}
            >
              Inicio
            </a>


            <a
              href="#automatizaciones"
              className={linkClass}
            >
              Automatizaciones
            </a>


            <a
              href="#servicios"
              className={linkClass}
            >
              Servicios
            </a>


            <a
              href="#casos"
              className={linkClass}
            >
              Casos
            </a>


            <a
              href="#sobre-mi"
              className={linkClass}
            >
              Sobre mí
            </a>


            <a
              href="#contacto"
              className={linkClass}
            >
              Contacto
            </a>

          </div>

        </div>



        {open && (

          <div className="mt-4 rounded-xl bg-white shadow-lg p-5 flex flex-col gap-4 md:hidden">


            <a
              href="#inicio"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Inicio
            </a>


            <a
              href="#automatizaciones"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Automatizaciones
            </a>


            <a
              href="#servicios"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Servicios
            </a>


            <a
              href="#casos"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Casos
            </a>


            <a
              href="#sobre-mi"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Sobre mí
            </a>


            <a
              href="#contacto"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Contacto
            </a>


          </div>

        )}


      </nav>

    </header>
  );
}

export default Navbar;