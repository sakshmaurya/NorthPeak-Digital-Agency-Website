import { motion } from "framer-motion";
import FloatingDots from "./FloatingDots";
import {
  ArrowRight,
  Play,
  Code2,
  MonitorSmartphone,
  ShieldCheck,
  TrendingUp,
  Star,
} from "lucide-react";

import HeroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#020817] text-white pt-36 pb-24"
    >
      {/* Background Glow */}

     <div className="absolute inset-0 overflow-hidden">

  {/* Floating Animated Dots */}
  <FloatingDots />


  {/* Blue Glow */}
  <div
    className="
    absolute
    -top-40
    -left-40
    w-[700px]
    h-[700px]
    rounded-full
    bg-blue-600/20
    blur-[180px]
    "
  />


  {/* Cyan Glow */}
  <div
    className="
    absolute
    bottom-0
    right-0
    w-[600px]
    h-[600px]
    rounded-full
    bg-cyan-500/10
    blur-[180px]
    "
  />


  {/* Radial Background */}
  <div
    className="
    absolute
    inset-0
    bg-[radial-gradient(circle_at_center,rgba(37,99,235,.15),transparent_70%)]
    "
  />


</div>

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-400 text-sm font-medium">

              <Star size={16} fill="currentColor" />

              WEB DEVELOPMENT & DIGITAL SOLUTIONS

            </div>

            {/* Heading */}

            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">

              Build.

              <br />

              Optimize.

              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">

                Grow.

              </span>

            </h1>

            {/* Description */}

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">

              NorthPeak Digital builds high-performance websites,
              web applications, and digital experiences that
              help businesses generate more leads, increase
              conversions and scale faster.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#contact"
                className="rounded-full bg-blue-600 px-8 py-4 font-semibold flex items-center gap-2 shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition-all duration-300 hover:-translate-y-1"
              >

                Get Free Proposal

                <ArrowRight size={18} />

              </a>

              <a
                href="#services"
                className="rounded-full border border-slate-700 bg-slate-900 px-8 py-4 flex items-center gap-2 hover:border-blue-500 hover:bg-slate-800 transition-all"
              >

                <Play size={18} />

                Explore Services

              </a>

            </div>

           
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative"
          >

            {/* Main Image */}

            <img
              src={HeroImage}
              alt="NorthPeak Digital Dashboard"
              className="rounded-[32px] border border-slate-800 shadow-[0_40px_80px_rgba(37,99,235,.25)]"
            />

            {/* Floating Growth Card */}

            <div className="hidden lg:block absolute -bottom-8 -left-8 rounded-3xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl p-6 shadow-2xl">

              <p className="text-slate-400 text-sm">
                Average Growth
              </p>

              <h2 className="mt-2 text-4xl font-bold text-blue-400">
                +180%
              </h2>

              <p className="mt-2 text-slate-500 text-sm">
                in client conversions
              </p>

            </div>

            {/* Floating Rating */}

            <div className="hidden lg:flex absolute top-8 -right-8 items-center gap-4 rounded-2xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl px-6 py-4 shadow-xl">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl">
                ⭐
              </div>

              <div>

                <h3 className="text-lg font-bold">
                  5.0 Rating
                </h3>

                <p className="text-sm text-slate-400">
                  Trusted Worldwide
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}