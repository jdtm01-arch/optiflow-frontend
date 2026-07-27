interface SectionTitleProps {
  title: string;
  description?: string;
  theme?: "light" | "dark";
}

function SectionTitle({
  title,
  description,
  theme = "light",
}: SectionTitleProps) {

  const titleStyle =
    theme === "dark"
      ? "text-white"
      : "text-slate-900";


  const descriptionStyle =
    theme === "dark"
      ? "text-slate-300"
      : "text-slate-600";


  return (
    <div>

      <h2
        className={`text-3xl font-bold ${titleStyle}`}
      >
        {title}
      </h2>


      {description && (

        <p
          className={`mt-4 text-lg ${descriptionStyle}`}
        >
          {description}
        </p>

      )}

    </div>
  );
}

export default SectionTitle;