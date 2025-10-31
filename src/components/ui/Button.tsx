interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button
      className={`bg-accent-sun hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
