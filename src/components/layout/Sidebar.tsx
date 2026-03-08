import {
  MoreVertical,
  LayoutDashboard,
  Rocket,
  Atom,
  Calculator,
  Code
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

interface SidebarProps {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

const Sidebar = ({ toggleSidebar, sidebarOpen }: SidebarProps) => {
  const location = useLocation();
  const [indicatorTop, setIndicatorTop] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const links = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Astronomia", icon: Rocket, path: "/simulations/astronomia" },
    { name: "Física", icon: Atom, path: "/simulations/fisica" },
    { name: "Matemática", icon: Calculator, path: "/simulations/matematica" },
    { name: "Programação", icon: Code, path: "/simulations/programacao" },
  ];

  useEffect(() => {
    const activeIndex = links.findIndex(
      (link) => link.path === location.pathname
    );

    if (activeIndex !== -1 && itemRefs.current[activeIndex]) {
      setIndicatorTop(itemRefs.current[activeIndex]!.offsetTop);
    }
  }, [location.pathname]);

  return (
    <div className="h-full p-4 flex flex-col relative">

      {/* INDICADOR ANIMADO */}
      <div
        className="absolute left-0 w-1 bg-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.8)] rounded-r-full transition-all duration-500"
        style={{
          top: indicatorTop,
          height: 40,
        }}
      />

      {/* TOPO */}
      <div className="flex items-center justify-between mb-10">
        {sidebarOpen && (
          <h1 className="text-cyan-400 text-xl font-bold">
            ExploraMente
          </h1>
        )}

        <button
          onClick={toggleSidebar}
          className="
            p-2
            rounded-lg
            transition-all duration-300
            hover:bg-cyan-500/10
            hover:shadow-[0_0_15px_rgba(0,212,255,0.6)]
          "
        >
          <MoreVertical
            className={`
              w-5 h-5 text-cyan-400
              transition-transform duration-500
              ${sidebarOpen ? "rotate-0" : "rotate-180"}
            `}
          />
        </button>
      </div>

      {/* LINKS */}
      <nav
        className={`
          flex flex-col space-y-6
          ${sidebarOpen ? "items-start" : "items-center"}
        `}
      >
        {links.map((link, index) => {
          const Icon = link.icon;

          return (
            <NavLink key={index} to={link.path}>
              <div
  ref={(el) => {
    itemRefs.current[index] = el;
  }}
  style={{
    transitionDelay: `${index * 80}ms`,
  }}
  className={`
    group relative flex items-center w-full
    ${sidebarOpen ? "gap-4 justify-start" : "justify-center"}
    text-gray-400 hover:text-cyan-300
    transition-all duration-500
    h-10
    transform
    ${sidebarOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}
  `}
>
                <Icon
  className="
    w-5 h-5
    transition-all
    duration-300
    group-hover:scale-110
    group-hover:rotate-6
    group-hover:text-cyan-300
  "
/>

                {sidebarOpen && (
                  <span>{link.name}</span>
                )}

                {!sidebarOpen && (
                  <span
                    className="
                      absolute left-16 z-50
                      bg-[#111827]
                      text-sm
                      px-3 py-1
                      rounded-md
                      opacity-0
                      group-hover:opacity-100
                      transition
                      whitespace-nowrap
                      border border-cyan-500/20
                      shadow-xl
                      pointer-events-none
                    "
                  >
                    {link.name}
                  </span>
                )}
              </div>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;