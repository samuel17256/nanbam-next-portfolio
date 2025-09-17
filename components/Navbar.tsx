'use client'

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-opacity-80 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 text-2xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Nanbam Luka
            </span>
          </div>

          <div className="hidden md:flex space-x-8 text-white font-medium">
            <a href="/" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>

          <div className="hidden md:block">
            <a
              href="/resume"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-400 text-black font-semibold shadow hover:scale-105 transition"
            >
              Resume
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none text-2xl"
              aria-label="Toggle Menu"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800 bg-opacity-95 backdrop-blur-md px-6 pb-4 space-y-4 text-white font-medium">
          <a href="#home" className="block hover:text-cyan-400 transition">
            Home
          </a>
          <a href="#about" className="block hover:text-cyan-400 transition">
            About
          </a>
          <a href="#projects" className="block hover:text-cyan-400 transition">
            Projects
          </a>
          <a href="#contact" className="block hover:text-cyan-400 transition">
            Contact
          </a>
          <a
            href="/resume"
            className="block text-center px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-400 text-black font-semibold shadow hover:scale-105 transition"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
