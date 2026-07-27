import Container from "./ui/Container";
import { motion } from "framer-motion";


function Footer() {

  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">

      <Container>

        <div className="grid gap-12 md:grid-cols-4 mb-12">


          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <h3 className="text-lg font-bold text-white mb-4">
              Automation Lab
            </h3>

            <p className="text-sm leading-relaxed">
              Automatización de procesos, desarrollo de soluciones digitales y mejora operativa.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >

            <h4 className="font-semibold text-white mb-4">Navegación</h4>

            <ul className="space-y-2 text-sm">
              <li><a href="#inicio" className="hover:text-white transition">Inicio</a></li>
              <li><a href="#automatizaciones" className="hover:text-white transition">Automatizaciones</a></li>
              <li><a href="#servicios" className="hover:text-white transition">Servicios</a></li>
              <li><a href="#casos" className="hover:text-white transition">Casos</a></li>
            </ul>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >

            <h4 className="font-semibold text-white mb-4">Empresa</h4>

            <ul className="space-y-2 text-sm">
              <li><a href="#sobre-mi" className="hover:text-white transition">Sobre mí</a></li>
              <li><a href="#contacto" className="hover:text-white transition">Contacto</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
            </ul>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >

            <h4 className="font-semibold text-white mb-4">Legal</h4>

            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition">Términos</a></li>
              <li><a href="#" className="hover:text-white transition">Cookies</a></li>
            </ul>

          </motion.div>

        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 Automation Lab. Todos los derechos reservados.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Twitter</a>
              <a href="#" className="hover:text-white transition">LinkedIn</a>
              <a href="#" className="hover:text-white transition">GitHub</a>
            </div>
          </div>
        </div>

      </Container>

    </footer>
  );
}


export default Footer;