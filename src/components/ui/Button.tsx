interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "whatsapp";
}

function Button({
  children,
  variant = "primary",
}: ButtonProps) {

  const styles = {
    primary:
      "bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer flex items-center justify-center w-full",

    secondary:
      "border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition cursor-pointer flex items-center justify-center w-full",

    whatsapp:
      "bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg hover:opacity-75 transition cursor-pointer flex items-center justify-center w-full",
  };


  return (
    <button className={styles[variant]}>
      {children}
    </button>
  );
}

export default Button;