import Button from "../ui/Button";
import Container from "../ui/Container";
import HeroVisual from "./HeroVisual";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center bg-slate-950 text-white"
    >

      <Container>

        <div className="grid md:grid-cols-2 gap-12 items-center">


          <div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold leading-tight"
            >
              Automatiza procesos.
              <br />
              Libera tiempo.
              <br />
              Haz crecer tu empresa.
            </motion.h1>


            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 text-lg text-slate-300"
            >
              Ayudo a empresas a ordenar procesos,
              reducir tareas manuales y aprovechar
              la tecnología mediante automatización.
            </motion.p>


            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-4"
            >

              <Button>
                Ver automatizaciones
              </Button>


              <Button variant="secondary">
                Contactarme
              </Button>

            </motion.div>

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