import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  description?: string;
  theme?: "light" | "dark";
  centered?: boolean;
  badge?: string;
}

function SectionTitle({
  title,
  description,
  theme = "light",
  centered = true,
  badge,
}: SectionTitleProps) {

  const titleStyle =
    theme === "dark"
      ? "text-white"
      : "text-slate-900";

  const descriptionStyle =
    theme === "dark"
      ? "text-slate-300"
      : "text-slate-600";

  const containerClass = centered ? "text-center max-w-3xl mx-auto" : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={containerClass}
    >
      {badge && (
        <div className="mb-4 inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
          {badge}
        </div>
      )}

      <h2
        className={`text-3xl md:text-4xl font-bold ${titleStyle} leading-tight`}
      >
        {title}
      </h2>


      {description && (

        <p
          className={`mt-4 text-lg ${descriptionStyle} leading-relaxed`}
        >
          {description}
        </p>

      )}

    </motion.div>
  );
}

export default SectionTitle;