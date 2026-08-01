import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { motion } from "framer-motion";


function ContactSection() {

  return (
    <section
      id="contacto"
      className="py-24 bg-gradient-to-br from-slate-950 to-slate-900 text-white"
    >

      <Container>

        <div className="max-w-2xl mx-auto text-center mb-12">

          <SectionTitle
            theme="dark"
            title="Hablemos sobre automatización"
            description="Cuéntame qué proceso consume tiempo en tu empresa y revisemos cómo podría mejorarse mediante tecnología."
            centered
          />

        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          action="https://formspree.io/f/xzzygzzj"
          method="POST"
          className="max-w-2xl mx-auto grid gap-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Nombre"
            required
            className="rounded-lg px-4 py-3 bg-white/10 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            required
            className="rounded-lg px-4 py-3 bg-white/10 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <input
            type="text"
            name="company"
            placeholder="Empresa"
            className="rounded-lg px-4 py-3 bg-white/10 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <select
            name="automation_type"
            className="rounded-lg px-4 py-3 bg-white/10 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >

            <option className="bg-slate-900">Tipo de automatización que necesita</option>

            <option className="bg-slate-900">Seguimiento de clientes</option>

            <option className="bg-slate-900">Gestión de tareas internas</option>

            <option className="bg-slate-900">Reportes automáticos</option>

            <option className="bg-slate-900">Inventarios</option>

            <option className="bg-slate-900">Otro proceso</option>

          </select>

          <textarea
            rows={5}
            name="message"
            placeholder="Describe brevemente el proceso que quieres mejorar"
            required
            className="rounded-lg px-4 py-3 bg-white/10 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />

          <div className="mt-4 flex justify-center">

            <button type="submit">
              <Button>
                Enviar solicitud
              </Button>
            </button>

          </div>

        </motion.form>

      </Container>

    </section>
  );
}

export default ContactSection;