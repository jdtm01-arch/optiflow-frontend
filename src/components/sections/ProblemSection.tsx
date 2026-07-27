import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

function ProblemSection() {

  const problems = [
    {
      title: "Procesos manuales",
      description:
        "Muchas tareas repetitivas consumen horas que podrían dedicarse a actividades de mayor valor.",
    },
    {
      title: "Información dispersa",
      description:
        "Datos repartidos entre hojas de cálculo, mensajes y diferentes herramientas dificultan la gestión.",
    },
    {
      title: "Falta de seguimiento",
      description:
        "Tareas, clientes o compromisos pueden quedar olvidados por falta de organización.",
    },
    {
      title: "Decisiones sin información",
      description:
        "La falta de reportes actualizados dificulta conocer qué ocurre realmente en la empresa.",
    },
  ];


  return (
    <section className="py-24 bg-slate-50">

      <Container>

        <SectionTitle
          title="Problemas que la automatización puede resolver"
          description="Muchas empresas pierden tiempo y oportunidades no por falta de esfuerzo, sino por procesos que pueden ser mejorados."
        />


        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {problems.map((problem) => (

            <Card key={problem.title}>

              <h3 className="text-xl font-bold">
                {problem.title}
              </h3>

              <p className="mt-4 text-slate-600">
                {problem.description}
              </p>

            </Card>

          ))}

        </div>


      </Container>

    </section>
  );
}

export default ProblemSection;