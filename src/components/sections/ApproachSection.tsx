import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";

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
      className="py-24"
    >

      <Container>

        <SectionTitle
          title="Mi enfoque"
          description="La automatización efectiva comienza entendiendo el problema, no instalando una herramienta."
        />


        <div className="mt-12 grid gap-6 md:grid-cols-4">

          {steps.map((step) => (

            <Card key={step.number}>

              <span className="text-blue-600 font-bold text-xl">
                {step.number}
              </span>


              <h3 className="mt-4 text-xl font-bold">
                {step.title}
              </h3>


              <p className="mt-4 text-slate-600">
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