import { motion } from "framer-motion";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

function Badge({ children, variant = "primary" }: BadgeProps) {
  const variants = {
    primary: "bg-blue-50 text-blue-700 border border-blue-200",
    secondary: "bg-slate-100 text-slate-700 border border-slate-200",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${variants[variant]}`}
    >
      {children}
    </motion.div>
  );
}

export default Badge;
