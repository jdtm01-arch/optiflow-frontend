interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "whatsapp";
  disabled?: boolean;
}

function Button({
  children,
  variant = "primary",
  disabled = false,
}: ButtonProps) {

  const styles = {
    primary:
      "bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition cursor-pointer flex items-center justify-center w-full disabled:bg-blue-400 disabled:cursor-not-allowed",

    secondary:
      "border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition cursor-pointer flex items-center justify-center w-full disabled:opacity-50 disabled:cursor-not-allowed",

    whatsapp:
      "bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg hover:opacity-75 transition cursor-pointer flex items-center justify-center w-full disabled:opacity-50 disabled:cursor-not-allowed",
  };


  return (
    <button className={styles[variant]} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;