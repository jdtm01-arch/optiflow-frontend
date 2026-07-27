import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  trend?: string;
  icon?: React.ReactNode;
}

function StatCard({ value, label, trend, icon }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="text-center"
    >
      {icon && <div className="mb-2">{icon}</div>}
      <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
        {value}
      </div>
      <div className="text-slate-600 font-medium">{label}</div>
      {trend && <div className="text-green-600 text-sm mt-1">{trend}</div>}
    </motion.div>
  );
}

export default StatCard;
