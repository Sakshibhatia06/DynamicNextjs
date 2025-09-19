"use client";
import avatar1 from "@/assets/avatar-1.png";
import Image from "next/image";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "“Working with Primescalar transformed our lead generation. We saw real results, fast.”",
    name: "Ahmed Khan",
    title: "Marketing Manager @ Emirates Driving School",
  },
  {
    text: "“From high CPLs to consistent leads—this team knows what they’re doing.”",
    name: "Sarah Malik",
    title: "Director of Operations @ Dubai Real Estate Group",
  },
  {
    text: "“Exceptional ROI and strategic clarity. Our campaigns have never been stronger.”",
    name: "Ayesha R.",
    title: "Head of Growth @ Medical Training Institute",
  },
  {
    text: "“They helped us cut costs and scale smarter—exactly what we needed.”",
    name: " Omar Al Habsi",
    title: "Digital Lead @ Dubai Food Café",
  },
  {
    text: "“Seamless strategy, solid execution. Our leads doubled in weeks.”",
    name: "Fatima Noor",
    title: "Marketing Executive @ Healthcare Learning Hub",
  },
  {
    text: "“Professional, performance-focused, and reliable—highly recommended.”",
    name: "Rami Z.",
    title: "Sales Director @ Emirates Realty Group",
  },
];

export const Testimonials = () => {
  return <section className="py-20 md:py-20">
    <div className="container">
      <h2 className="text-5xl md:text-6xl text-center tracking-tighter font-medium">Beyond Expectations</h2>
      <p className="text-white/70 text-lg md:text-xl text-center mt-5 tracking-tight max-w-sm mx-auto"></p>
      <div className="flex overflow-hidden mt-10 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div 
        initial={{
          translateX:'-50%', 
        }}
        animate={{
          translateX:'0',
        }}
        transition={{
          repeat:Infinity,
          ease:"linear",
          duration:30,
        }}
        className="flex gap-5 pr-5 flex-none">
          {[...testimonials,...testimonials].map((testimonial) => (
            <div key={testimonial.name} className="border border-white/15 p-6 md:p-10 rounded-xl bg-[linear-gradient(to_bottom_left,rgb(140,69,255,.3),black)] max-w-xs md:max-w-md flex-none">
              <div className="text-lg tracking-tight md:text-2xl">{testimonial.text}</div>
              <div className="flex items-center gap-3 mt-5">
               
                <div className="">
                  <div>{testimonial.name}</div>
                  <div className="text-white/50 text-sm">{testimonial.title}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>;
};
