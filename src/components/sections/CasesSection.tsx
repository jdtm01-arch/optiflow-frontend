import {
  Factory,
  Users,
  ClipboardList,
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";


function CasesSection() {

  const cases = [
    {
      icon: Factory,
      title: "Reporte automático de producción",
      industry: "Empresa manufacturera",
      problem:
        "La gerencia recibe información de producción con retraso porque los datos se recopilan manualmente.",
      solution:
        "Registro digital de producción y generación automática de reportes para responsables.",
      result:
        "Mayor visibilidad operativa y decisiones basadas en información actualizada.",
    },
    {
      icon: Users,
      title: "Seguimiento comercial automatizado",
      industry: "Empresa de servicios",
      problem:
        "Clientes interesados pueden perderse por falta de seguimiento organizado.",
      solution:
        "Sistema de recordatorios y alertas automáticas para el equipo comercial.",
      result:
        "Mejor control de oportunidades y reducción de clientes olvidados.",
    },
    {
      icon: ClipboardList,
      title: "Gestión de tareas internas",
      industry:
        "Empresas con varios equipos",
      problem:
        "Actividades importantes quedan pendientes porque no existe un seguimiento centralizado.",
      solution:
        "Sistema digital de tareas, responsables y estados.",
      result:
        "Mayor organización y cumplimiento de compromisos internos.",
    },
  ];


  return (
    <section
      id="casos"
      className="py-24 bg-slate-50"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Casos</p>
          <SectionTitle
            title="Historias de éxito en automatización"
            description="Ejemplos de cómo la automatización puede aplicarse a diferentes tipos de empresas y procesos."
            centered
          />
        </div>

        <div className="grid gap-6">

          {cases.map((item) => {

            const Icon = item.icon;

            return (

              <Card key={item.title}>

                <div className="flex items-start gap-6">

                  <div className="flex-shrink-0">
                    <Icon
                      size={44}
                      className="text-blue-600"
                    />
                  </div>

                  <div className="flex-1">

                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-semibold text-blue-600 text-sm">
                      {item.industry}
                    </p>

                    <div className="mt-4 space-y-3 text-slate-600 text-sm">

                      <p>
                        <strong className="text-slate-900">Problema:</strong> {item.problem}
                      </p>

                      <p>
                        <strong className="text-slate-900">Solución:</strong> {item.solution}
                      </p>

                      <p>
                        <strong className="text-slate-900">Impacto:</strong> {item.result}
                      </p>

                    </div>

                  </div>

                </div>

              </Card>

            );

          })}

        </div>


      </Container>

    </section>
  );
}

export default CasesSection;

          {cases.map((item) => {

            const Icon = item.icon;

            return (

              <Card key={item.title}>

                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={`https://source.unsplash.com/collection/190727/800x600?sig=${encodeURIComponent(item.title)}`}
                      alt={item.title}
                      className="w-full h-44 object-cover"
                    />
                  </div>

                  <div className="flex items-start gap-5 mt-4">

                    <Icon
                      size={36}
                      className="text-blue-600 shrink-0"
                    />


                    <div>

                      <h3 className="text-xl font-bold">
                        {item.title}
                      </h3>


                      <p className="mt-2 font-medium text-blue-600">
                        {item.industry}
                      </p>


                      <div className="mt-5 space-y-3 text-slate-600">

                        <p>
                          <strong>
                            Problema:
                          </strong>{" "}
                          {item.problem}
                        </p>


                        <p>
                          <strong>
                            Solución:
                          </strong>{" "}
                          {item.solution}
                        </p>


                        <p>
                          <strong>
                            Impacto:
                          </strong>{" "}
                          {item.result}
                        </p>

                      </div>

                    </div>

                  </div>

                </Card>

            );

          })}

        </div>


      </Container>

    </section>
  );
}

export default CasesSection;