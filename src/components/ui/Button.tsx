interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="
        px-5
        py-2
        rounded-xl
        bg-cyan-500/20
        text-cyan-300
        border border-cyan-400/30
        transition-all
        duration-300
        hover:bg-cyan-400/30
        hover:shadow-[0_0_15px_rgba(0,212,255,0.5)]
      "
    >
      {children}
    </button>
  );
};

export default Button;