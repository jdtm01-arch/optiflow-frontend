interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

function Button({
  children,
  variant = "primary",
}: ButtonProps) {

  const styles = {
    primary:
      "bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition",

    secondary:
      "border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition",
  };


  return (
    <button className={styles[variant]}>
      {children}
    </button>
  );
}

export default Button;