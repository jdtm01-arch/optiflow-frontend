import { Cog, BarChart3, Clock, TrendingUp } from "lucide-react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

function ProblemSection() {

  const problems = [
    {
      icon: Cog,
      title: "Procesos manuales",
      description:
        "Muchas tareas repetitivas consumen horas que podrían dedicarse a actividades de mayor valor.",
    },
    {
      icon: BarChart3,
      title: "Información dispersa",
      description:
        "Datos repartidos entre hojas de cálculo, mensajes y diferentes herramientas dificultan la gestión.",
    },
    {
      icon: Clock,
      title: "Falta de seguimiento",
      description:
        "Tareas, clientes o compromisos pueden quedar olvidados por falta de organización.",
    },
    {
      icon: TrendingUp,
      title: "Decisiones sin información",
      description:
        "La falta de reportes actualizados dificulta conocer qué ocurre realmente en la empresa.",
    },
  ];


  return (
    <section className="py-24 bg-white">

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Problemas</p>
          <SectionTitle
            title="Tu operación está siendo frenada por tareas manuales"
            description="Muchas empresas pierden tiempo y oportunidades no por falta de esfuerzo, sino por procesos que pueden ser mejorados."
            
            centered
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {problems.map((problem) => {
            const Icon = problem.icon;
            return (
            <Card key={problem.title}>

              <Icon size={40} className="text-blue-600 mb-4" />

              <h3 className="text-xl font-bold text-slate-900">
                {problem.title}
              </h3>

              <p className="mt-3 text-slate-600 leading-relaxed text-justify">
                {problem.description}
              </p>

            </Card>
          );
          })}

        </div>


      </Container>

    </section>
  );
}

export default ProblemSection;