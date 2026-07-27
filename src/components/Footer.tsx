import Container from "./ui/Container";


function Footer() {

  return (
    <footer className="bg-slate-900 text-slate-300 py-12">

      <Container>

        <div className="grid gap-8 md:grid-cols-3">


          <div>

            <h3 className="text-xl font-bold text-white">
              Automation Lab
            </h3>

            <p className="mt-4">
              Automatización de procesos,
              desarrollo de soluciones digitales
              y mejora operativa para empresas.
            </p>

          </div>



          <div>

            <h4 className="font-bold text-white">
              Navegación
            </h4>


            <ul className="mt-4 space-y-2">

              <li>
                <a href="#automatizaciones">
                  Automatizaciones
                </a>
              </li>

              <li>
                <a href="#servicios">
                  Servicios
                </a>
              </li>

              <li>
                <a href="#casos">
                  Casos de uso
                </a>
              </li>

              <li>
                <a href="#sobre-mi">
                  Sobre mí
                </a>
              </li>

            </ul>

          </div>




          <div>

            <h4 className="font-bold text-white">
              Contacto
            </h4>


            <p className="mt-4">
              Disponible para proyectos,
              oportunidades laborales
              y colaboraciones.
            </p>

          </div>


        </div>



        <div className="border-t border-slate-800 mt-10 pt-6 text-sm">

          © 2026 Automation Lab.
          Todos los derechos reservados.

        </div>


      </Container>

    </footer>
  );
}


export default Footer;