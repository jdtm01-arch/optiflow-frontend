import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import { clients } from "./data/clients";
import { useState } from "react";
import { usePreloadImages } from "../../hooks/usePreloadImages";

function ClientFollowUpDemo() {
  const [selectedClient, setSelectedClient] = useState(clients[0]);
  const [hasError, setHasError] = useState(false);
  const [status, setStatus] = useState(selectedClient.status);

  // Preload demo images
  usePreloadImages([
    "/images/demos/1.png",
    "/images/demos/2.png",
    "/images/demos/3.png",
    "/images/demos/4.png",
    "/images/demos/5.png",
    "/images/demos/6.png",
    "/images/demos/7.png",
    "/images/demos/seguimiento_de_abonados.png",
  ]);
  return (
    <section className="py-24 bg-slate-50">

      <Container>

        <SectionTitle
          title="Seguimiento inteligente de abonados"
          description="Simulación de un sistema automatizado para seguimiento post instalación, detección de fallas y alertas al equipo responsable."
          centered
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-bold text-slate-900">
                    Clientes
                </h2>

                <div className="mt-6 space-y-4">

                    {clients.map((client) => (
                    <div
                        key={client.id}
                        onClick={() => setSelectedClient(client)}
                        className="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition"
                        >
                        <h3 className="font-bold text-slate-900">
                            {client.name}
                        </h3>

                        <p className="text-sm text-slate-600">
                            Código: {client.id}
                        </p>

                        <p className="text-sm text-slate-600">
                            Servicio: {client.service}
                        </p>

                        <p className="text-sm text-slate-600">
                            Estado: {client.status}
                        </p>

                    </div>
                    ))}

                </div>

          </div>


          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold text-slate-900">
                Simulación
            </h2>

            <div className="mt-6">

                <p className="text-slate-600">
                Cliente seleccionado:
                </p>

                <p className="font-bold text-slate-900">
                {selectedClient.name}
                </p>

                <p className="text-sm text-slate-600">
                Estado actual: {status}
                </p>

                <button
                onClick={() => {
                    setHasError(true);
                    setStatus("Falla reportada");
                }}
                className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
                >
                Simular falla del cliente
                </button>

                {hasError && (
                <div className="mt-8 rounded-lg border border-red-300 bg-red-50 p-5">

                    <h3 className="font-bold text-red-700">
                    Falla detectada
                    </h3>

                    <p className="mt-3 text-sm text-slate-700">
                    El cliente {selectedClient.name} indicó problemas con el servicio.
                    </p>

                    <p className="mt-3 text-sm text-slate-700">
                    Se generaron alertas automáticamente:
                    </p>

                    <ul className="mt-3 text-sm text-slate-700 list-disc list-inside">
                    <li>Supervisor notificado</li>
                    <li>Técnico instalador notificado</li>

                    <div className="mt-6 space-y-4">

                        <div className="bg-white rounded-lg p-4 border">
                            <h4 className="font-bold text-slate-900">
                            Mensaje al supervisor
                            </h4>

                            <p className="mt-2 text-sm text-slate-600">
                            El cliente {selectedClient.id} con nombre:
                            {" "}
                            {selectedClient.name}
                            {" "}
                            está indicando que presentó una falla en el servicio
                            y requiere atención inmediata.
                            </p>
                        </div>


                        <div className="bg-white rounded-lg p-4 border">
                            <h4 className="font-bold text-slate-900">
                            Mensaje al técnico instalador
                            </h4>

                            <p className="mt-2 text-sm text-slate-600">
                            Nuevo reporte asignado. Revisar servicio del cliente:
                            {" "}
                            {selectedClient.name}.
                            </p>
                        </div>

                    </div>
                    </ul>

                </div>
                )}

            </div>

          </div>

          <div className="mt-8 bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold text-slate-900">
                Historial de seguimiento
            </h2>


            <div className="mt-6 space-y-4">

                <div className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 0 - Instalación realizada
                </p>
                <p className="text-sm text-slate-600">
                    Servicio instalado y seguimiento activado.
                </p>
                </div>


                <div className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 2 - Primer contacto
                </p>
                <p className="text-sm text-slate-600">
                    Confirmación inicial del funcionamiento del servicio.
                </p>
                </div>


                <div className="border-l-4 border-blue-600 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 7 - Segundo contacto
                </p>
                <p className="text-sm text-slate-600">
                    Validación del servicio y detección de posibles fallas.
                </p>
                </div>


                <div className="border-l-4 border-slate-300 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 15 - Tercer contacto
                </p>
                <p className="text-sm text-slate-600">
                    Seguimiento de satisfacción del cliente.
                </p>
                </div>


                <div className="border-l-4 border-slate-300 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 25 - Cuarto contacto
                </p>
                <p className="text-sm text-slate-600">
                    Última validación antes del cierre.
                </p>
                </div>


                <div className="border-l-4 border-green-500 pl-4">
                <p className="font-semibold text-slate-900">
                    Día 30 - Seguimiento finalizado
                </p>
                <p className="text-sm text-slate-600">
                    El cliente queda fuera del flujo automático si no presenta fallas.
                </p>
                </div>

             </div>

          </div>

        </div>

      </Container>

    </section>
  );
}

export default ClientFollowUpDemo;