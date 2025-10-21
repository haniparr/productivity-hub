// Header.tsx
"use client";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import Container from "./Container";
import { SidebarTrigger } from "@/app/components/ui/sidebar";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Nanti implement ke document.documentElement
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header
      className="
      sticky top-0 z-50      
      rounded-t-xl 
      bg-transparent             
      dark:bg-gray-900/80      
      backdrop-blur-md         
      border-b                 
      border-gray-200 
      dark:border-gray-800
      flex
      items-center
      justify-between
    "
    >
      <SidebarTrigger />
      <Container>
        <div
          className="
          flex items-center 
          h-16   
        "
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-xl">Productivity Hub</span>
          </div>

          {/* Actions */}
        </div>
      </Container>
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="
                p-2 rounded-lg
                hover:bg-gray-100 
                dark:hover:bg-gray-800
                transition-colors
              "
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
