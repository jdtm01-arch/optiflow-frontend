import {
  Search,
  Code2,
  Link2,
  TrendingUp,
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";


function ServicesSection() {

  const services = [
    {
      icon: Search,
      title: "Análisis de procesos",
      description:
        "Identifico tareas repetitivas, problemas operativos y oportunidades donde la automatización puede generar valor.",
    },
    {
      icon: Code2,
      title: "Desarrollo de soluciones",
      description:
        "Creo herramientas web internas y automatizaciones adaptadas a las necesidades del negocio.",
    },
    {
      icon: Link2,
      title: "Integración de herramientas",
      description:
        "Conecto sistemas, plataformas y fuentes de información para mejorar el flujo de trabajo.",
    },
    {
      icon: TrendingUp,
      title: "Optimización continua",
      description:
        "Analizo resultados y propongo mejoras para que los procesos sigan evolucionando.",
    },
  ];


  return (
    <section
      id="servicios"
      className="py-24"
    >

      <Container>

        <SectionTitle
          title="Servicios"
          description="Acompaño a empresas en el proceso de identificar oportunidades, crear soluciones y mejorar su operación."
        />


        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {services.map((service) => {

            const Icon = service.icon;

            return (
              <Card key={service.title}>

                <Icon
                  size={36}
                  className="text-blue-600"
                />


                <h3 className="mt-6 text-xl font-bold">
                  {service.title}
                </h3>


                <p className="mt-4 text-slate-600">
                  {service.description}
                </p>

              </Card>
            );

          })}

        </div>


      </Container>

    </section>
  );
}

export default ServicesSection;