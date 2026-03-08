import { ReactNode } from "react";

interface SimulationLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const SimulationLayout = ({
  title,
  subtitle,
  children,
}: SimulationLayoutProps) => {
  return (
    <div className="relative z-10 p-4 md:p-8 flex flex-col gap-6">

      {/* HEADER */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-cyan-400">
          {title}
        </h1>

        {subtitle && (
          <p className="text-gray-400">
            {subtitle}
          </p>
        )}
      </div>

      {/* GRID PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* ÁREA DE SIMULAÇÃO */}
        <div
          className="
            lg:col-span-2
            bg-[#0f172a]/70
            border border-cyan-500/20
            rounded-xl
            p-6
            backdrop-blur-md
            shadow-lg
            min-h-[400px]
          "
        >
          {children}
        </div>

        {/* PAINEL LATERAL */}
        <div
          className="
            bg-[#0f172a]/60
            border border-cyan-500/10
            rounded-xl
            p-6
            backdrop-blur-md
            shadow-md
            min-h-[400px]
          "
        >
          <h2 className="text-cyan-400 font-semibold mb-4">
            Controles
          </h2>

          <div className="text-gray-400 text-sm">
            Área preparada para sliders, botões e configurações.
          </div>
        </div>

      </div>
    </div>
  );
};

export default SimulationLayout;