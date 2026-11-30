"use client";

import { slideIn } from "@/utils/motion";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="flex-center py-8 px-4 border-t border-border/40 mt-12">
      <motion.div
        variants={slideIn({ direction: "down", type: "spring", duration: 0.5 })}
        initial="hidden"
        animate="show"
        className="flex-center flex-col gap-2 text-sm text-muted-foreground"
      >
        <p className="text-center">
          Designed & Built by <span className="font-semibold text-foreground">Judelin Inélus</span>
        </p>
        <p className="text-center text-xs">
          Copyright &copy; {currentYear} &bull; All rights reserved
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;