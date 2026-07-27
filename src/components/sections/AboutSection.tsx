import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import { Briefcase, BookOpen, Lightbulb } from "lucide-react";


function AboutSection() {

  const highlights = [
    {
      icon: Briefcase,
      title: "Experiencia empresarial",
      description:
        "He trabajado dentro de organizaciones donde pude conocer de primera mano los retos operativos, la gestión diaria y la importancia de procesos ordenados.",
    },
    {
      icon: BookOpen,
      title: "Aprendizaje autodidacta",
      description:
        "He desarrollado conocimientos en desarrollo web, automatización, integración de herramientas y creación de soluciones digitales.",
    },
    {
      icon: Lightbulb,
      title: "Filosofía profesional",
      description:
        "Creo que la tecnología debe simplificar el trabajo de las personas y ayudar a las empresas a tomar mejores decisiones.",
    },
  ];


  return (
    <section
      id="sobre-mi"
      className="py-24 bg-slate-100"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Sobre mí</p>
          <SectionTitle
            title="Mi historia y motivación"
            description="Una combinación de experiencia operativa, curiosidad tecnológica y enfoque en mejora de procesos."
            centered
          />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
              alt="Sobre mí - Profesional"
              className="rounded-lg shadow-md w-full h-80 object-cover"
            />
          </div>
          
          <div className="max-w-lg">
            <p className="text-lg text-slate-600 leading-relaxed text-justify">
              Soy una persona orientada a identificar problemas, ordenar procesos y buscar soluciones mediante tecnología.
              Mi objetivo es ayudar a empresas a reducir tareas manuales, mejorar la organización y aprovechar mejor su información.
            </p>
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {highlights.map((item) => {
            const Icon = item.icon;
            return (
            <Card key={item.title}>

              <Icon size={36} className="text-blue-600 mb-4" />

              <h3 className="text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed text-justify">
                {item.description}
              </p>

            </Card>
          );
          })}

        </div>

      </Container>

    </section>
  );
}

export default AboutSection;