
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const MathModule: React.FC = () => {
  const [equation, setEquation] = useState('x^2');
  const [range, setRange] = useState([-10, 10]);

  const data = useMemo(() => {
    const points = [];
    for (let x = range[0]; x <= range[1]; x += 0.5) {
      try {
        // Simple evaluator for demo (using new Function for sandbox-ish behavior)
        // In production, use math.js
        const y = new Function('x', `return ${equation.replace('x^2', 'x*x').replace('x^3', 'x*x*x')}`)(x);
        points.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) });
      } catch (e) {
        // Skip invalid points
      }
    }
    return points;
  }, [equation, range]);

  return (
    <div className="h-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Gráfico de funções matemáticas</h1>
          <p className="text-gray-400">Visualize funções algébricas e suas derivadas em tempo real.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-[#111827] border border-gray-800 p-2 rounded-xl">
             <span className="text-xs text-gray-500 px-2 uppercase font-bold tracking-widest">Presets</span>
             <div className="flex gap-2 p-1">
               <button onClick={() => setEquation('x*x')} className="px-3 py-1 bg-gray-800 rounded-lg hover:bg-cyan-500/20 transition-colors">x²</button>
               <button onClick={() => setEquation('Math.sin(x)')} className="px-3 py-1 bg-gray-800 rounded-lg hover:bg-cyan-500/20 transition-colors">sin(x)</button>
               <button onClick={() => setEquation('Math.abs(x)')} className="px-3 py-1 bg-gray-800 rounded-lg hover:bg-cyan-500/20 transition-colors">|x|</button>
             </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 h-[calc(100vh-250px)]">
        <div className="lg:col-span-3 bg-[#111827] border border-gray-800 rounded-3xl p-6 flex flex-col">
          <div className="flex-1 w-full h-full min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="x" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
                  itemStyle={{ color: '#00D4FF' }}
                />
                <ReferenceLine x={0} stroke="#4B5563" />
                <ReferenceLine y={0} stroke="#4B5563" />
                <Line 
                  type="monotone" 
                  dataKey="y" 
                  stroke="#00D4FF" 
                  strokeWidth={3} 
                  dot={false}
                  animationDuration={300}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Expression</label>
            <input 
              type="text" 
              value={equation}
              onChange={(e) => setEquation(e.target.value)}
              className="w-full bg-[#0B1F3B] border border-gray-700 rounded-xl px-4 py-3 text-cyan-400 font-mono focus:border-cyan-500 focus:outline-none transition-all"
              placeholder="e.g. x * x"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Domain Range</label>
            <div className="flex items-center gap-4">
              <input 
                type="number" 
                value={range[0]} 
                onChange={(e) => setRange([parseInt(e.target.value), range[1]])}
                className="w-full bg-[#0B1F3B] border border-gray-700 rounded-xl px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none"
              />
              <span className="text-gray-600">to</span>
              <input 
                type="number" 
                value={range[1]} 
                onChange={(e) => setRange([range[0], parseInt(e.target.value)])}
                className="w-full bg-[#0B1F3B] border border-gray-700 rounded-xl px-4 py-2 text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="p-4 bg-cyan-500/5 rounded-2xl border border-cyan-500/20">
            <h4 className="text-[#00D4FF] font-bold mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Live Insight
            </h4>
            <p className="text-sm text-gray-400">
              O gráfico é renderizado usando mapeamento de coordenadas. Qualquer função suportada pelo objeto Math (como Math.sin, Math.cos) funcionará!
            </p>
          </div>
          
          <button className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-cyan-900/40 hover:brightness-110 transition-all">
            Calcular derivada
          </button>
        </div>
      </div>
    </div>
  );
};

export default MathModule;
