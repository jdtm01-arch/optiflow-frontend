import {
  Database,
  MessageCircle,
  Workflow,
  BarChart3,
} from "lucide-react";
import { motion } from "framer-motion";

function HeroVisual() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="relative w-full max-w-2xl"
    >

      <div className="rounded-2xl border border-slate-700 bg-slate-900 py-20 px-12">

        <div className="grid gap-9">


          <div className="flex items-center gap-4">

            <Database className="text-blue-400" size={40} shrink-0 />

            <span className="text-lg font-medium">
              Datos empresariales
            </span>

          </div>


          <div className="flex items-center gap-4">

            <Workflow className="text-blue-400" size={40} shrink-0 />

            <span className="text-lg font-medium">
              Procesos automatizados
            </span>

          </div>


          <div className="flex items-center gap-4">

            <MessageCircle className="text-blue-400" size={40} shrink-0 />

            <span className="text-lg font-medium">
              Comunicación automática
            </span>

          </div>


          <div className="flex items-center gap-4">

            <BarChart3 className="text-blue-400" size={40} shrink-0 />

            <span className="text-lg font-medium">
              Información para decidir
            </span>

          </div>


        </div>

      </div>

    </motion.div>
  );
}

export default HeroVisual;