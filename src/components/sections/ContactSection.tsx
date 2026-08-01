import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { motion } from "framer-motion";

// Initialize EmailJS with your public key
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!formRef.current) return;

    setLoading(true);
    setMessage(null);

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current
      );
      
      if (result.status === 200) {
        setMessage({ type: "success", text: "¡Correo enviado exitosamente! Te contactaremos pronto." });
        formRef.current.reset();
      }
    } catch (error) {
      setMessage({ 
        type: "error", 
        text: "Error al enviar el correo. Intenta de nuevo." 
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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
          ref={formRef}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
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

          <div className="mt-4 flex flex-col gap-4">
            {message && (
              <div className={`p-3 rounded-lg text-center font-medium ${
                message.type === "success" 
                  ? "bg-green-500/20 text-green-300" 
                  : "bg-red-500/20 text-red-300"
              }`}>
                {message.text}
              </div>
            )}
            <div className="flex justify-center">
              <button type="submit" disabled={loading}>
                <Button disabled={loading}>
                  {loading ? "Enviando..." : "Enviar solicitud"}
                </Button>
              </button>
            </div>
          </div>

        </motion.form>

      </Container>

    </section>
  );
}

export default ContactSection;