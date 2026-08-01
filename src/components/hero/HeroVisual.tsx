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

      <div className="rounded-2xl border border-slate-700 bg-slate-900 py-6 md:py-20 px-6 md:px-12">

        <div className="grid gap-4 md:gap-9">


          <div className="flex items-center gap-3 md:gap-4">

            <div className="w-7 h-7 md:w-10 md:h-10 flex items-center justify-center">
              <Database className="text-blue-400 w-full h-full" />
            </div>

            <span className="text-sm md:text-lg font-medium">
              Datos empresariales
            </span>

          </div>


          <div className="flex items-center gap-3 md:gap-4">

            <div className="w-7 h-7 md:w-10 md:h-10 flex items-center justify-center">
              <Workflow className="text-blue-400 w-full h-full" />
            </div>

            <span className="text-sm md:text-lg font-medium">
              Procesos automatizados
            </span>

          </div>


          <div className="flex items-center gap-3 md:gap-4">

            <div className="w-7 h-7 md:w-10 md:h-10 flex items-center justify-center">
              <MessageCircle className="text-blue-400 w-full h-full" />
            </div>

            <span className="text-sm md:text-lg font-medium">
              Comunicación automática
            </span>

          </div>


          <div className="flex items-center gap-3 md:gap-4">

            <div className="w-7 h-7 md:w-10 md:h-10 flex items-center justify-center">
              <BarChart3 className="text-blue-400 w-full h-full" />
            </div>

            <span className="text-sm md:text-lg font-medium">
              Información para decidir
            </span>

          </div>


        </div>

      </div>

    </motion.div>
  );
}

export default HeroVisual;