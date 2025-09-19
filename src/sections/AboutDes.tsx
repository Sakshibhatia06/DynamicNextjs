'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Particles from 'react-tsparticles'; // For particles background
import { loadFull } from 'tsparticles';

const teamMembers = [
  {
    name: 'Fathima Tarfa',
    title: 'Co-Founder & The Soul Behind Market Breakthroughs',
    description: (
      <>
        Fathima didn’t just co-found Primescaler — <strong><i>she ignited it</i></strong>.
        <br />
        A powerhouse of <strong>performance marketing and social media expertise</strong>, she defined herself as the <strong>soul of Primescaler</strong>, the one who turned ideas into momentum.
        <br />
        She was the first to believe in our formula so deeply, she took it to the market <b>before anyone else did.</b><br/>
         While others hesitated, she acted.
        <br /><br />
        Her bold experiments turned into success stories.
        <br />
        Her clients turned into believers.
        <br />
        Her actions earned us <b>name recognition, market trust,</b> and the confidence to scale further.<br/>
        Today, Primescaler stands firm because she refused to let it remain an idea.<br/><br/>
        <div className='font-semibold'>
        “She moved it.<br/>
She proved it.<br/>
She made the market listen.”
        </div>

      </>
    ),
    image: '/team/fathima.jpg',
    signature: '/signatures/fathima-signature.png',
  },
  {
    name: 'Shahrooz',
    title: 'Director & The Scaling Scientist',
    description:(
      <>
      <div>
      Every strategy needs a backbone.<br/><br/>
Shahrooz brought the <strong>science of scaling</strong>: deep testing, experimenting across industries, decoding what actually drives ROI.<br/><br/>

His intense obsession with refining the formula helped us crack what we now call our <strong>"Eureka Moment"</strong>:<br/>
A tested, proven method to grow businesses <strong>at the lowest possible marketing cost</strong> with <strong>guaranteed impact.</strong><br/><br/>

We don’t just run campaigns — we <strong>engineer growth</strong>.
</div>
      </>

    ),
  },
  {
    name: 'Rohit',
    title: 'Chief Design Officer (CDO)',
    description:(
      <>
      <div>
      You can't scale what doesn’t <b><i>look</i></b> like it belongs at the top.<br/>

Rohit brought the brand <strong>alive, aligning niche, design,</strong> and purpose in every visual and asset.<br/><br/>
His understanding of brand psychology turned our clients' identities into magnets for attention and trust.<br/><br/>

<b>Where strategy meets soul — Rohit delivers.</b>

      </div>
      </>
    ),
  },
  {
    name: 'Mr. Ashraff',
    title: 'Chairman & The Believer Who Gave Us Wings',
    description:(
      <>
      <div>
      <strong>Mr. Ashraff,</strong> a multi-business owner with ventures across the UAE and overseas, saw the spark in our model before the world did.<br/><br/>

He didn’t just support the vision, <strong>he powered it.</strong><br/>
With his deep business wisdom, sharp judgment, and unmatched trust, he embraced our mission to shift how the world sees marketing.<br/>
<br/>
<i>Thanks to his leadership, we planted our roots and began making noise — not just in the market, but in the mindset of every business owner we met.</i>
</div>
      </>
    ),
  }
];

export default function OurStory() {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <div className="relative font-serif text-white py-20 px-6 lg:px-12 overflow-hidden">

      {/* Background Particles */}
      <Particles
        id="tsparticles"
        className='w-[0]'
        init={particlesInit}
        options={{
          particles: {
            number: {
              value: 60,
              density: {
                enable: true,
                value_area: 800
              }
            },
            shape: {
              type: "circle",
              stroke: {
                width: 0,
                color: "#ffffff"
              }
            },
            opacity: {
              value: 0.5,
              random: true,
              anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1
              }
            },
            size: {
              value: 3,
              random: true,
              anim: {
                enable: true,
                speed: 4,
                size_min: 0.1
              }
            },
            move: {
              enable: true,
              speed: 1,
              direction: "none",
              random: true,
              straight: false,
              out_mode: "out",
              bounce: false
            }
          },
          interactivity: {
            events: {
              onhover: {
                enable: true,
                mode: "repulse"
              }
            }
          }
        }}
      />

      {/* Adnan's Introduction */}
      <div className="flex justify-center items-center mb-20">
                <motion.div
                    className="bg-white/10 max-w-fit text-center backdrop-blur-sm text-2xl md:text-4xl font-bold text-white px-6 py-2 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    OUR STORY
                </motion.div>
      </div>

      {/* Adnan's Story */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9 }}
        className="relative py-12 lg:px-20 px-8 mb-20 rounded-2xl bg-black bg-opacity-40 ring-1 ring-purple-700 shadow-[0_0_30px_10px_rgba(128,0,255,0.5)] backdrop-blur-lg animate-glow"
      >
        <h2 className="text-3xl font-extrabold text-purple-300 mb-4">Md Adnan</h2>
        <p className="text-purple-100 leading-relaxed text-lg space-y-6">
       <strong> How Primescaler was born to rewrite the rules of business growth </strong><br/><br/>

It started with a frustration:<br/>
Watching powerful businesses bleed money on marketing, with no actual growth.<br/><br/>
        I’m Adnan — <b>The Founder Of Primescaler</b>, a marketing strategist who spent a decade inside agencies and startups, and I kept asking myself:<br/><br/>
“Why does no one guarantee results?”<br/>
“Why do campaigns feel like guesswork instead of science?”<br/><br/>

That’s when the vision for <strong>Primescaler</strong> was born, a firm that doesn’t just run ads, but <strong>scales businesses with predictable, guaranteed results.</strong><br/><br/>

<i className='font-semibold'>But this wasn’t a solo journey.</i></p>
      </motion.div>

      <div className="space-y-24">
  {teamMembers.map((member, index) => (
    <motion.div
      key={member.name}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`flex flex-col-reverse md:flex-row ${
        index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
      } items-center gap-10`}
    >
      {/* Image Section with Scale-up Effect on Hover */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="relative w-full mt-10 md:w-1/2 h-72 rounded-3xl overflow-hidden shadow-xl border border-purple-800"
      >
        <Image
          alt={member.name}
          fill
          className="object-cover grayscale hover:grayscale-0 transition duration-500"
        />
      </motion.div>

      {/* Content Section */}
      <div className="md:w-1/2 space-y-4 px-2">
        <h3 className="text-3xl font-bold text-purple-300 leading-snug">{member.name}</h3>
        <h4 className="text-lg font-medium text-purple-400 leading-relaxed">{member.title}</h4>
        <p className="text-purple-100 leading-relaxed text-base">{member.description}</p>
        <Image
          src={member.signature}
          alt={`${member.name} signature`}
          width={160}
          height={50}
          className="pt-2 opacity-90"
        />
      </div>
    </motion.div>
  ))}
</div>


        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center mt-16 text-purple-300 italic text-xl max-w-3xl mx-auto"
        >
          “This isn’t just a company to us, it’s a commitment. A commitment to every entrepreneur who dares to grow but feels stuck. We built Primescaler to break the norms, serve results, and partner with the bold.”
          <p className="mt-4 text-purple-400 font-bold">— Md Adnan</p>
        </motion.blockquote>
      </div>
  );
}
