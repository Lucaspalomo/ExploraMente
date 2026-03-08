
import React, { useState } from 'react';

const CodeModule: React.FC = () => {
  const [code, setCode] = useState(`// Welcome to QuantoriaX Coding Challenge\n\nfunction calculateForce(mass, acceleration) {\n  return mass * acceleration;\n}\n\nconst result = calculateForce(10, 9.8);\nconsole.log("Force:", result, "N");`);
  const [output, setOutput] = useState('');

  const runCode = () => {
    setOutput('Compiling...\n');
    setTimeout(() => {
        try {
            const logs: string[] = [];
            const customConsole = {
                log: (...args: any[]) => logs.push(args.join(' '))
            };
            
            // Execute in a restricted scope for demo
            const fn = new Function('console', code);
            fn(customConsole);
            
            setOutput(logs.join('\n') || 'Execution complete (no output)');
        } catch (e: any) {
            setOutput('Error: ' + e.message);
        }
    }, 500);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Laboratório de Algoritmos</h1>
          <p className="text-gray-400">Resolva problemas científicos usando a lógica moderna do JavaScript.</p>
        </div>
        <button 
          onClick={runCode}
          className="px-8 py-3 bg-green-500 text-black font-bold rounded-xl flex items-center gap-2 hover:bg-green-400 transition-all active:scale-95"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          RUN CODE
        </button>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-250px)]">
        <div className="flex flex-col bg-[#011627] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="px-6 py-3 bg-black/40 border-b border-gray-800 flex justify-between items-center">
            <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-gray-500 font-mono">experiment.js</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-transparent p-6 font-mono text-cyan-50 focus:outline-none resize-none"
            spellCheck={false}
          />
        </div>

        <div className="flex flex-col bg-[#111827] border border-gray-800 rounded-3xl overflow-hidden">
          <div className="px-6 py-3 bg-black/40 border-b border-gray-800">
            <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Console Output</span>
          </div>
          <div className="flex-1 p-6 font-mono text-sm overflow-auto">
            {output ? (
                <pre className="text-gray-300">{output}</pre>
            ) : (
                <span className="text-gray-600 italic">Ainda não há resultados. Execute seu código para ver os resultados.</span>
            )}
          </div>
          
          <div className="p-6 bg-blue-500/5 border-t border-gray-800">
            <h4 className="text-sm font-bold text-blue-400 mb-2 uppercase">Desafio: Cálculo da gravidade</h4>
            <p className="text-xs text-gray-500">
                Modifique a função para calcular o peso de um objeto em Marte (g = 3,721 m/s²).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeModule;
