import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { motion } from "framer-motion";

function ApproachSection() {

  const steps = [
    {
      number: "01",
      title: "Analizar",
      description:
        "Comprender el proceso actual, identificar problemas y encontrar oportunidades de mejora.",
    },
    {
      number: "02",
      title: "Diseñar",
      description:
        "Crear una solución adaptada a las necesidades reales del negocio.",
    },
    {
      number: "03",
      title: "Automatizar",
      description:
        "Implementar herramientas tecnológicas para reducir tareas repetitivas.",
    },
    {
      number: "04",
      title: "Mejorar",
      description:
        "Medir resultados y continuar optimizando los procesos.",
    },
  ];


  return (
    <section
      id="enfoque"
      className="py-24 bg-slate-950 text-white"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-400 font-semibold mb-3">Cómo funciona</p>
          <SectionTitle
            theme="dark"
            title="En 4 pasos hacia la automatización"
            description="Nuestro enfoque garantiza que la solución sea efectiva, personalizada y sostenible."
            centered
          />
        </div>

        <div className="grid gap-6 md:grid-cols-4">

          {steps.map((step, idx) => (

            <Card key={step.number} className="!bg-slate-900 !border-slate-700 !border hover:!border-blue-500/50 hover:!bg-slate-800">

              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent mb-4"
              >
                {step.number}
              </motion.div>

              <h3 className="text-xl font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-3 text-slate-300 leading-relaxed text-justify">
                {step.description}
              </p>

            </Card>

          ))}

        </div>


      </Container>

    </section>
  );
}

export default ApproachSection;