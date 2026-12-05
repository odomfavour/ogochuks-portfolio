"use client";

import { weddingProject } from "@/utils/data";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

export default function HeroSection() {
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(220px circle at ${glowX}px ${glowY}px, rgba(174, 200, 255, 0.24), transparent)`;

  return (
    <section className="group/hero max-w-[1440px] mx-auto">
      <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#0E121B] text-white">
        <div className="w-11/12 mx-auto">
          <div className="flex md:flex-row flex-col-reverse items-center gap-8 lg:pt-14 pt-[100px]">
            <div className="lg:w-3/5 w-full">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="text-left"
              >
                <h1 className="md:text-[32px] text-[28px] font-bold text-[#B0B3B5] mb-5">
                  Hi there! I’m{" "}
                  <span className="text-[#C0D5FF]">Ogochukwu Odom</span>
                </h1>

                <h3
                  className="text-white font-bold md:text-[48px] mb-3 text-[30px] md:leading-[56px] leading-[40px]"
                  aria-live="polite"
                >
                  <TypeAnimation
                    sequence={[
                      "Frontend Engineer building modern web experiences.",
                      2000,
                      "Passionate about performance, UI, and clean code.",
                      2000,
                      "Frontend Engineer crafting Digital Experiences",
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </h3>

                <p className="md:text-lg text-[#E1E4EA] mb-8 leading-[24px]">
                  Transforming innovative designs into compelling web
                  applications with 3+ years of
                  <br /> expertise in React, Next.js, and modern frontend
                  technologies.
                </p>

                <div className="flex gap-x-5">
                  <Link
                    href="#portfolio"
                    className="work-link inline-block bg-[#335CFF] hover:bg-[#335CFF]/90 text-white p-[10px] rounded-[10px] transition text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C0D5FF]"
                  >
                    View My Work
                  </Link>
                  <Link
                    href="#contact"
                    className="inline-block border-[#E1E4EA] border text-white p-[10px] rounded-[10px] transition text-sm"
                  >
                    Let&apos;s Connect
                  </Link>
                </div>
              </motion.div>
            </div>

            <div className="lg:w-2/5 w-full">
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative mx-auto h-[300px] w-11/12 overflow-hidden rounded-tl-[150px] shadow-lg md:h-[640px]"
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;

                  const bounds = event.currentTarget.getBoundingClientRect();
                  glowX.set(event.clientX - bounds.left);
                  glowY.set(event.clientY - bounds.top);
                  glowOpacity.set(1);
                }}
                onPointerLeave={() => glowOpacity.set(0)}
              >
                <Image
                  src="/ogo.png"
                  alt="Profile Picture"
                  fill
                  className="object-top object-cover"
                />
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 motion-reduce:hidden"
                  style={{ background: glow, opacity: glowOpacity }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#171722] opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-has-[.work-link:focus-visible]/hero:opacity-100 [@media(hover:hover)]:group-has-[.work-link:hover]/hero:opacity-100"
                >
                  <div className="absolute inset-x-0 top-0 bottom-14">
                    <Image
                      src={weddingProject.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 37vw, (min-width: 768px) 42vw, 85vw"
                      loading="eager"
                      className="object-contain"
                    />
                  </div>
                  <p className="absolute inset-x-0 bottom-0 bg-[#0E121B]/90 px-6 py-4 font-semibold">
                    {weddingProject.title}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
