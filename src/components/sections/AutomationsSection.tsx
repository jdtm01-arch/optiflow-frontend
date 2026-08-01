import { useState } from "react";
import {
  MessageCircle,
  ClipboardCheck,
  FileText,
  Package,
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import Card from "../ui/Card";
import Button from "../ui/Button";
import DemoModal from "../modals/DemoModal";


function AutomationsSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const automations = [
    {
      icon: MessageCircle,
      title: "Seguimiento inteligente de abonados",
      problem:
        "Después de una instalación, las empresas pueden perder visibilidad sobre la satisfacción del cliente y posibles fallas del servicio.",
      benefit:
        "Seguimiento automático, detección temprana de problemas y alertas al equipo responsable para actuar rápidamente.",
      hasDemo: true,
    },
    {
      icon: ClipboardCheck,
      title: "Gestión de tareas internas",
      problem:
        "Muchas actividades quedan pendientes sin responsables claros.",
      benefit:
        "Organización, seguimiento y mayor cumplimiento de tareas.",
    },
    {
      icon: FileText,
      title: "Reportes automáticos a gerencia",
      problem:
        "La información importante llega tarde o requiere trabajo manual.",
      benefit:
        "Reportes actualizados para tomar decisiones con información real.",
    },
    {
      icon: Package,
      title: "Control inteligente de inventarios",
      problem:
        "Los equipos detectan problemas cuando ya existe falta de stock.",
      benefit:
        "Alertas automáticas cuando un producto alcanza niveles mínimos.",
    },
  ];


  return (
    <section
      id="automatizaciones"
      className="py-24 bg-white"
    >

      <Container>

        <div className="mb-16">
          <p className="text-center text-blue-600 font-semibold mb-3">Automatizaciones</p>
          <SectionTitle
            title="Automatizaciones que transforman tu negocio"
            description="Ejemplos de procesos donde la tecnología puede reducir trabajo manual y mejorar la operación."
            centered
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">


          {automations.map((automation) => {

            const Icon = automation.icon;

            return (

              <Card key={automation.title}>

                <div className="flex items-start gap-4 mb-4">
                  <Icon
                    size={40}
                    className="text-blue-600 shrink-0 mt-1"
                  />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {automation.title}
                </h3>


                <p className="mt-4 text-slate-600 text-sm">
                  <strong>Problema:</strong> {automation.problem}
                </p>


                <p className="mt-3 text-slate-600 text-sm">
                  <strong>Beneficio:</strong> {automation.benefit}
                </p>


                <div className="mt-6">

                  {automation.hasDemo ? (
                    <button onClick={() => setIsDemoOpen(true)}>
                      <Button variant="secondary">
                        ▶ Ver demo
                      </Button>
                    </button>
                  ) : (
                    <div className="text-sm text-slate-500">Próximamente</div>
                  )}

                </div>


              </Card>

            );

          })}


        </div>


      </Container>

      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />

    </section>
  );
}

export default AutomationsSection;