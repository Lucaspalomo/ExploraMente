
import React, { Suspense } from 'react';

const AstronomiaModule: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Explorador Cósmico</h1>
        <p className="text-gray-400">Visualização 3D interativa das órbitas planetárias e da mecânica celeste.</p>
      </div>

      <div className="flex-1 bg-black rounded-3xl border border-gray-800 relative overflow-hidden group">
        {/* In a real scenario, we would use <Canvas> from @react-three/fiber here */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-yellow-400 shadow-[0_0_100px_rgba(250,204,21,0.6)] mx-auto mb-8 animate-pulse"></div>
                <div className="relative w-96 h-96 border border-gray-800 rounded-full mx-auto">
                    <div className="absolute top-0 left-1/2 -ml-3 -mt-3 w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] animate-[spin_10s_linear_infinite]"></div>
                </div>
                <p className="mt-8 text-gray-500 font-mono uppercase tracking-[0.2em]">Simulação Heliocêntrica Carregada</p>
            </div>
        </div>

        <div className="absolute bottom-8 right-8 bg-glass p-6 rounded-2xl max-w-xs">
            <h4 className="text-sm font-bold text-white mb-2 uppercase">Você sabia?</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
                Vênus é o planeta mais quente do nosso sistema solar, com uma temperatura superficial de cerca de 465 graus Celsius, embora Mercúrio esteja mais próximo do Sol.
            </p>
        </div>

        <div className="absolute top-8 left-8 flex flex-col gap-3">
            <button className="p-3 bg-gray-900/80 border border-gray-800 rounded-xl hover:bg-cyan-500/20 text-white transition-all">Ampliar</button>
            <button className="p-3 bg-gray-900/80 border border-gray-800 rounded-xl hover:bg-cyan-500/20 text-white transition-all">Diminuir</button>
            <button className="p-3 bg-gray-900/80 border border-gray-800 rounded-xl hover:bg-cyan-500/20 text-white transition-all">Alternar órbitas</button>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-4 gap-4">
        {['Mercury', 'Venus', 'Earth', 'Mars'].map(planet => (
            <div key={planet} className="bg-[#111827] border border-gray-800 p-4 rounded-xl hover:border-cyan-500/50 cursor-pointer transition-all">
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">{planet}</span>
                <div className="h-1 bg-gray-800 mt-2 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-1/2"></div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default AstronomiaModule;
