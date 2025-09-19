"use client";

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { Engine } from "tsparticles-engine";
import { Button } from "@/components/Button";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Header } from "./Header";

export default function ContactHeader() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen overflow-hidden text-white flex flex-col">
      {/* Moving Stars */}
      <Particles
        className="absolute inset-0"
        init={particlesInit}
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          particles: {
            color: { value: "#F1F1F1" },
            number: { value: 80, density: { enable: true, area: 800 } },
            size: { value: 1 },
            move: { enable: true, speed: 0.4 },
            opacity: { value: 0.9 },
          },
        }}
      />

      {/* Background with Purple Gradient Completion */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a021c] via-[#2f1048] to-[#1f0531] opacity-80"></div>

      <Header></Header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-4">
      {/* Animated Text Block */}
      <motion.div
        className="bg-white/10 backdrop-blur-sm text-white px-4 py-1 rounded-full text-lg mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Feel free to share your thoughts - let's build something great together!
      </motion.div>

      {/* Animated Paragraph */}
      <motion.p
        className="text-lg text-gray-300 max-w-2xl mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        We'd love to hear from you! Whether you have a question, need assistance, or are looking to collaborate on a new project, our team is here to help. 
        Use the form below to send us your message, and we'll get back to you as soon as possible.
      </motion.p>

      {/* Animated Buttons */}
      <motion.div
        className="flex space-x-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        <Button>
          Contact Us →
        </Button>
      </motion.div>
    </div>
</div>

  );
}
