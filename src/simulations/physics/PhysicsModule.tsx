
import React, { useState, useEffect, useRef } from 'react';

const PhysicsModule: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gravity, setGravity] = useState(9.8);
  const [isSimulating, setIsSimulating] = useState(false);
  const [stats, setStats] = useState({ height: 0, velocity: 0, time: 0 });

  useEffect(() => {
    if (!isSimulating) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let startTime = Date.now();
    let animationFrameId: number;

    const render = () => {
      const currentTime = (Date.now() - startTime) / 1000;
      const h0 = 400; // Starting height on canvas
      const scale = 5; // Pixels per meter
      
      const v = gravity * currentTime;
      const dy = 0.5 * gravity * currentTime * currentTime * scale;
      const y = h0 + dy;

      if (y > canvas.height - 40) {
        setIsSimulating(false);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Floor
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(0, canvas.height - 20, canvas.width, 20);

      // Draw Object
      ctx.beginPath();
      ctx.arc(canvas.width / 2, y, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#00D4FF';
      ctx.fill();
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00D4FF';
      ctx.closePath();

      setStats({
        height: parseFloat(((canvas.height - 20 - y) / scale).toFixed(2)),
        velocity: parseFloat(v.toFixed(2)),
        time: parseFloat(currentTime.toFixed(2)),
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isSimulating, gravity]);

  const reset = () => {
    setIsSimulating(false);
    setStats({ height: 0, velocity: 0, time: 0 });
    const canvas = canvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="h-full">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Laboratório de Queda Livre
        </h1>
        <p className="text-gray-400">Analise as leis da gravidade e da cinemática em um vácuo digital controlado.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-[#111827] border border-gray-800 rounded-3xl p-8 h-[600px] relative overflow-hidden">
          <canvas 
            ref={canvasRef} 
            width={800} 
            height={550} 
            className="w-full h-full block"
          />
          {!isSimulating && stats.time === 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <button 
                  onClick={() => setIsSimulating(true)}
                  className="px-12 py-5 bg-cyan-500 text-[#0B1F3B] text-xl font-black rounded-2xl hover:scale-105 transition-transform"
                >
                  RODAR EXPERIMENTO
                </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-wider text-sm">Dados em tempo real</h3>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-500">Time (t)</span>
                <span className="text-cyan-400 font-mono">{stats.time} s</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-500">Velocity (v)</span>
                <span className="text-cyan-400 font-mono">{stats.velocity} m/s</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-500">Height (h)</span>
                <span className="text-cyan-400 font-mono">{stats.height} m</span>
              </div>
            </div>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold mb-4 text-white uppercase tracking-wider text-sm">Constantes</h3>
            <label className="block text-xs text-gray-500 mb-2 font-bold uppercase">Gravidade (m/s²)</label>
            <input 
              type="range" 
              min="0" 
              max="30" 
              step="0.1"
              value={gravity}
              onChange={(e) => setGravity(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 mb-2"
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>0 (Orbit)</span>
              <span className="text-cyan-500 font-bold">{gravity}</span>
              <span>30 (Heavy)</span>
            </div>
          </div>

          <button 
            onClick={reset}
            className="w-full py-4 bg-gray-800 border border-gray-700 text-white font-bold rounded-2xl hover:bg-gray-700 transition-colors"
          >
            Redefinir experimento
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhysicsModule;
