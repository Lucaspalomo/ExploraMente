import { Link } from "react-router-dom";
import { Rocket, Atom, Calculator, Code } from "lucide-react";
import { useEffect, useState } from "react";

const modules = [
  {
    name: "Astronomia",
    path: "/simulations/astronomia",
    icon: Rocket,
  },
  {
    name: "Física",
    path: "/simulations/fisica",
    icon: Atom,
  },
  {
    name: "Matemática",
    path: "/simulations/matematica",
    icon: Calculator,
  },
  {
    name: "Programação",
    path: "/simulations/programacao",
    icon: Code,
  },
];

const Dashboard = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      <div className="text-center mb-16 mt-6">
  <h1 className="text-5xl font-bold text-cyan-400 mb-4 tracking-wide">
    Painel de Exploração
  </h1>

  <p className="text-gray-400 text-xl max-w-2xl mx-auto">
    Onde a <span className="text-cyan-400 font-semibold">Curiosidade</span> Ganha Vida
  </p>
</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {modules.map((module, index) => {
          const Icon = module.icon;

          return (
            <Link
              key={module.name}
              to={module.path}
              style={{ animationDelay: `${index * 150}ms` }}
              className="
                relative
                overflow-hidden
                group
                bg-white/5
                backdrop-blur-lg
                border border-white/10
                p-6
                rounded-2xl
                transition-all
                duration-500
                hover:scale-[1.05]
                hover:border-cyan-400
                hover:shadow-[0_0_40px_rgba(0,212,255,0.4)]
                opacity-0
                animate-fadeInUp
              "
            >
              {/* ✨ Efeito brilho */}
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-r
                  from-transparent
                  via-white/10
                  to-transparent
                  opacity-0
                  group-hover:opacity-100
                  transition
                  duration-700
                  blur-xl
                "
              ></div>

              {/* Conteúdo real */}
              <div className="relative z-10">
                <Icon className="w-8 h-8 text-cyan-400 mb-4 group-hover:text-cyan-300 transition-colors" />

                <h2 className="text-xl font-semibold text-cyan-300 mb-3">
                  {module.name}
                </h2>

                <p className="text-gray-400 text-sm">
                  Explore simulações interativas e aprofunde seu conhecimento.
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard; 