"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.jpg"
            alt="Go Career Camp Logo"
            width={90}
            height={90}
            className="rounded-md"
          />
          <h1 className="text-xl font-bold text-blue-900">
            Go Career Camp
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-6 text-gray-700 font-medium items-center">
          <Link href="/#home" className="hover:text-blue-800">Home</Link>
          <Link href="/#about" className="hover:text-blue-800">About</Link>
          <Link href="/#program" className="hover:text-blue-800">Program</Link>
          <Link href="/#skills" className="hover:text-blue-800">Skills</Link>
          <Link href="/#benefits" className="hover:text-blue-800">Benefits</Link>
          <Link href="/#who" className="hover:text-blue-800">Who Can Join</Link>
          <Link href="/#fees" className="hover:text-blue-800">Fees</Link>

          <Link
            href="/contact"
            className="px-4 py-2 rounded-md bg-blue-900 text-white font-semibold hover:bg-blue-800 transition"
          >
            Contact
          </Link>
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-blue-900 text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-4 text-gray-700 font-medium">

          <Link href="/#home" onClick={() => setIsOpen(false)} className="block">
            Home
          </Link>

          <Link href="/#about" onClick={() => setIsOpen(false)} className="block">
            About
          </Link>

          <Link href="/#program" onClick={() => setIsOpen(false)} className="block">
            Program
          </Link>

          <Link href="/#skills" onClick={() => setIsOpen(false)} className="block">
            Skills
          </Link>

          <Link href="/#benefits" onClick={() => setIsOpen(false)} className="block">
            Benefits
          </Link>

          <Link href="/#who" onClick={() => setIsOpen(false)} className="block">
            Who Can Join
          </Link>

          <Link href="/#fees" onClick={() => setIsOpen(false)} className="block">
            Fees
          </Link>

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="block text-center mt-4 px-4 py-3 rounded-md bg-blue-900 text-white font-semibold hover:bg-blue-800 transition"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
