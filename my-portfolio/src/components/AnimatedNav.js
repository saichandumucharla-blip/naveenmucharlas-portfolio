import React from "react";
export default function AnimatedNav() {
  return (
    <nav className="w-full flex justify-end py-6 pr-8 animate-fade-in">
      <a href="#skills" className="px-4 py-2 hover:text-cyan-400 transition">Skills</a>
      <a href="#projects" className="px-4 py-2 hover:text-cyan-400 transition">Projects</a>
      <a href="#education" className="px-4 py-2 hover:text-cyan-400 transition">Education</a>
      <a href="#contact" className="px-4 py-2 hover:text-cyan-400 transition">Contact</a>
    </nav>
  );
}
