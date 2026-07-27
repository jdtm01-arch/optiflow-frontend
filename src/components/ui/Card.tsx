import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

function Card({ children, className = "" }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`rounded-2xl border border-slate-200 p-8 bg-white shadow-md hover:shadow-xl hover:border-blue-300 hover:bg-blue-50/40 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default Card;