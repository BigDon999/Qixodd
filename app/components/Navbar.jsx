"use client";
import { useState } from "react";
import { FaGlobe } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#3A434B] text-white">
      <div className="max-w-19xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo - Far Left */}
        <div className="flex-shrink-0">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10 w-auto"
          />
        </div>

        {/* Desktop Menu - Far Right */}
        <div className="hidden md:flex items-center gap-4 ml-auto">
          <Link
            href="/login"
            className="border border-white px-4 py-1 rounded-md hover:bg-white hover:text-[#3A434B] transition"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="bg-green-500 px-4 py-1 rounded-md hover:bg-green-600 transition"
          >
            Register
          </Link>

          <FaGlobe className="text-xl cursor-pointer hover:text-green-400" />
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden ml-auto">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#3A434B] px-4 pb-4 flex flex-col gap-3">
          <Link
            href="/login"
            className="border border-white px-4 py-1 rounded-md hover:bg-white hover:text-[#3A434B] transition"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="bg-green-500 px-4 py-1 rounded-md hover:bg-green-600 transition"
          >
            Register
          </Link>

          <FaGlobe className="text-xl cursor-pointer hover:text-green-400" />
        </div>
      )}
    </nav>
  );
}
