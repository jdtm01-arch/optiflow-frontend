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
      badge: "Diagnóstico",
    },
    {
      icon: Code2,
      title: "Desarrollo de soluciones",
      description:
        "Creo herramientas web internas y automatizaciones adaptadas a las necesidades del negocio.",
      badge: "Implementación",
    },
    {
      icon: Link2,
      title: "Integración de herramientas",
      description:
        "Conecto sistemas, plataformas y fuentes de información para mejorar el flujo de trabajo.",
      badge: "Conectividad",
    },
    {
      icon: TrendingUp,
      title: "Optimización continua",
      description:
        "Analizo resultados y propongo mejoras para que los procesos sigan evolucionando.",
      badge: "Mejora",
    },
  ];


  return (
    <section
      id="servicios"
      className="py-24 bg-slate-100"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Servicios</p>
          <SectionTitle
            title="Todo lo que necesitas para automatizar"
            description="Soluciones potentes y personalizadas para empresas que quieren crecer más rápido."
            centered
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          {services.map((service) => {

            const Icon = service.icon;

            return (
              <Card key={service.title}>

                <div className="flex items-start justify-between mb-4">
                  <Icon
                    size={40}
                    className="text-blue-600"
                  />
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {service.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed text-justify">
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