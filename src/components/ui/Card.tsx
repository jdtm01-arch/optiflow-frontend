import { motion } from "framer-motion";

function Card({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-xl border p-6 bg-white shadow-sm hover:shadow-md transition"
    >
      {children}
    </motion.div>
  );
}

export default Card;