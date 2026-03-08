interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`
        bg-[#0f172a]/80
        backdrop-blur-lg
        border border-cyan-500/20
        rounded-2xl
        p-6
        transition-all
        duration-300
        hover:scale-[1.02]
        hover:border-cyan-400
        hover:shadow-[0_0_25px_rgba(0,212,255,0.3)]
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;