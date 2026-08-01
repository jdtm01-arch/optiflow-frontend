import { useEffect, useState } from "react";
import { HashLink } from "react-router-hash-link";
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


          <HashLink smooth to="/#inicio"
          className="
            text-xl font-bold text-blue-950 transition
          "
          onClick={closeMenu}
        >
          Automation Lab
        </HashLink>



          <button
            className="
              md:hidden text-blue-950 transition
            "
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>



          <div className="hidden md:flex gap-6">

            <HashLink smooth to="/#inicio"              
              className={linkClass}
            >
              Inicio
            </HashLink>


            <HashLink smooth to="/#automatizaciones"              
              className={linkClass}
            >
              Automatizaciones
            </HashLink>


            <HashLink smooth to="/#servicios"
              className={linkClass}
            >
              Servicios
            </HashLink>


            <HashLink smooth to="/#casos"
              className={linkClass}
            >
              Casos
            </HashLink>


            <HashLink smooth to="/#sobre-mi"
              className={linkClass}
            >
              Sobre mí
            </HashLink>


            <HashLink smooth to="/#contacto"
              className={linkClass}
            >
              Contacto
            </HashLink>

          </div>

        </div>



        {open && (

          <div className="mt-4 rounded-xl bg-white shadow-lg p-5 flex flex-col gap-4 md:hidden">

            <HashLink smooth to="/#inicio"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Inicio
            </HashLink>


            <HashLink smooth to="/#automatizaciones"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Automatizaciones
            </HashLink>


            <HashLink smooth to="/#servicios"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Servicios
            </HashLink>


            <HashLink smooth to="/#casos"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Casos
            </HashLink>


            <HashLink smooth to="/#sobre-mi"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Sobre mí
            </HashLink>


            <HashLink smooth to="/#contacto"
              className="text-slate-700 hover:text-blue-600 transition"
              onClick={closeMenu}
            >
              Contacto
            </HashLink>


          </div>

        )}


      </nav>

    </header>
  );
}

export default Navbar;