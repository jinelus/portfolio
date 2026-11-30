"use client";

import { useState, useEffect } from "react";
import { navariant } from "@/utils/motion";
import { motion } from "framer-motion";
import Link from "next/link";
import { BiMenuAltRight, BiX } from "react-icons/bi";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [changeNavbar, setChangeNavbar] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", changeNavbarFunc);

    return () => {
      window.removeEventListener("scroll", changeNavbarFunc);
    };
  }, []);

  const changeNavbarFunc = () => {
    if (
      document.body.scrollTop > 20 ||
      document.documentElement.scrollTop > 20
    ) {
      setChangeNavbar(true);
    } else {
      setChangeNavbar(false);
    }
  };

  return (
    <motion.nav
      variants={navariant}
      initial="hidden"
      animate="show"
      className={`w-full max-w-4xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between sticky top-0 z-40 ${
        changeNavbar ? "border-b border-border/60 shadow-lg" : ""
      } glassmorphism`}
    >
      <Link
        href={"/"}
        className="text-lg font-extrabold text-white font-caption select-none flex gap-x-2 items-center"
      >
        <div className="flex gap-x-2 items-center">
          <div className="relative w-10 h-10 rounded-full flex items-center justify-center pt-2 bg-white overflow-hidden shadow-inner">
            <Image
              src={"/assets/profil-1.png"}
              width={1200}
              height={1200}
              priority
              alt="Judelin Inélus"
              className="object-contain scale-150 w-full h-full"
            />
          </div>
          <span className="text-sm font-bold tracking-tight"> Judelin Inélus </span>
        </div>
        <div className="w-4 h-4">
          <Image
            src={"/assets/verified.png"}
            width={1200}
            height={1200}
            priority
            alt="Verified developer badge"
            className="object-contain scale-150 w-full h-full"
          />
        </div>
      </Link>

      <div
        className="flex md:hidden text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <BiX size={26} /> : <BiMenuAltRight size={26} />}
      </div>

      <div
        className={`w-[92%] max-w-sm transition-all duration-300 absolute left-1/2 -translate-x-1/2 top-full mt-2 md:static md:w-auto md:translate-x-0 md:mt-0 z-30 ${
          isOpen
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none md:opacity-100 md:scale-100 md:pointer-events-auto"
        }`}
      >
        <ul className="flex flex-col md:flex-row md:items-center bg-card/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-border/80 md:border-none rounded-2xl md:rounded-none shadow-2xl md:shadow-none p-3 md:p-0 gap-1 md:gap-2">
          <li className="items-nav w-full md:w-auto">
            <Link
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg hover:bg-accent/50 md:hover:bg-transparent md:hover:text-primary transition-all text-sm font-medium whitespace-nowrap"
            >
              About
            </Link>
          </li>
          <li className="items-nav w-full md:w-auto">
            <Link
              href="#experience"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg hover:bg-accent/50 md:hover:bg-transparent md:hover:text-primary transition-all text-sm font-medium whitespace-nowrap"
            >
              Experience
            </Link>
          </li>
          <li className="items-nav w-full md:w-auto">
            <Link
              href="#skills"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg hover:bg-accent/50 md:hover:bg-transparent md:hover:text-primary transition-all text-sm font-medium whitespace-nowrap"
            >
              Skills
            </Link>
          </li>
          <li className="items-nav w-full md:w-auto">
            <Link
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg hover:bg-accent/50 md:hover:bg-transparent md:hover:text-primary transition-all text-sm font-medium whitespace-nowrap"
            >
              Projects
            </Link>
          </li>
          <li className="items-nav w-full md:w-auto">
            <Link
              href="#contacts"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg hover:bg-accent/50 md:hover:bg-transparent md:hover:text-primary transition-all text-sm font-medium whitespace-nowrap"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
