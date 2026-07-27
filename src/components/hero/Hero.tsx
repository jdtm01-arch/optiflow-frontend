import Button from "../ui/Button";
import Container from "../ui/Container";
import HeroVisual from "./HeroVisual";

function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center bg-slate-950 text-white"
    >

      <Container>

        <div className="grid md:grid-cols-2 gap-12 items-center">


          <div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Automatiza procesos.
              <br />
              Libera tiempo.
              <br />
              Haz crecer tu empresa.
            </h1>


            <p className="mt-6 text-lg text-slate-300">
              Ayudo a empresas a ordenar procesos,
              reducir tareas manuales y aprovechar
              la tecnología mediante automatización.
            </p>


            <div className="mt-8 flex flex-wrap gap-4">

              <Button>
                Ver automatizaciones
              </Button>


              <Button variant="secondary">
                Contactarme
              </Button>

            </div>

          </div>



          <div className="flex justify-center">

            <HeroVisual />

          </div>


        </div>

      </Container>

    </section>
  );
}

export default Hero;