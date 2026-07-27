import {
  Database,
  MessageCircle,
  Workflow,
  BarChart3,
} from "lucide-react";

function HeroVisual() {
  return (
    <div className="relative w-full max-w-md">

      <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8">

        <div className="grid gap-6">


          <div className="flex items-center gap-4">

            <Database className="text-blue-400" size={32} />

            <span>
              Datos empresariales
            </span>

          </div>


          <div className="flex items-center gap-4">

            <Workflow className="text-blue-400" size={32} />

            <span>
              Procesos automatizados
            </span>

          </div>


          <div className="flex items-center gap-4">

            <MessageCircle className="text-blue-400" size={32} />

            <span>
              Comunicación automática
            </span>

          </div>


          <div className="flex items-center gap-4">

            <BarChart3 className="text-blue-400" size={32} />

            <span>
              Información para decidir
            </span>

          </div>


        </div>

      </div>

    </div>
  );
}

export default HeroVisual;