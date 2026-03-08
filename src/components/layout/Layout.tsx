import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import ParticlesBackground from "../ParticlesBackground";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="relative flex h-screen text-white overflow-hidden">
      <ParticlesBackground />

      {/* OVERLAY MOBILE */}
      {!sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden z-30" />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed md:relative
          z-40
          h-full
          transition-all duration-500 ease-in-out
          ${sidebarOpen ? "w-64" : "w-20"}
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          bg-[#0f172a]/90
          backdrop-blur-xl
          border-r border-cyan-500/20
        `}
      >
        <Sidebar
          sidebarOpen={sidebarOpen}
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
      </div>

      {/* CONTEÚDO */}
      <div
        className={`
          flex-1 flex flex-col transition-all duration-500
          ${sidebarOpen ? "md:ml-0" : ""}
        `}
      >
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <main className="p-4 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;