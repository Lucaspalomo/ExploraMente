import { Menu } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar = ({ toggleSidebar }: NavbarProps) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-[#0f172a]/70 backdrop-blur-md border-b border-cyan-500/20">
      
      

      <h1 className="text-3xl font-bold text-cyan-400">
  Bem-vindo ao ExploraMente
</h1>

<p className="text-gray-400 mt-2">
  Explore simulações interativas de física, matemática, astronomia e programação.
</p>
    </div>
  );
};

export default Navbar;