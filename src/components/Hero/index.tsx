"use client";

import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] w-full flex-col items-center justify-center overflow-hidden border-b-2 border-eva-text/[0.22] bg-eva-bg pt-[62px] text-center"
    >
      <div
        className="absolute inset-0 bg-right sm:bg-center"
        style={{
          backgroundImage: "url(/images/hero/bg-hero.jpeg)",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative px-4"
      >
        <h1 className="m-0">
          <img
            src="/images/hero/LOGO.png"
            alt="EVA — Estudio de canto"
            className="w-[350px] sm:w-[160px] md:w-[550px]"
          />
        </h1>
      </motion.div>

      <div className="relative z-10 mt-10 flex max-w-[440px] flex-col items-center gap-5 px-4 text-eva-text">
        <div className="flex flex-wrap justify-center gap-2">
          <a
            href="#clases"
            className="inline-flex min-w-[200px] items-center justify-center bg-eva-accent px-4 py-3 font-semibold text-[#201e1d] transition-colors hover:bg-eva-accent-400"
          >
            Ver clases →
          </a>
          <a
            href="#sobre-mi"
            className="inline-flex items-center justify-center border border-eva-accent-2 px-4 py-3 font-semibold text-eva-accent-2 transition-colors hover:bg-eva-accent-2/10"
          >
            Sobre mí
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
