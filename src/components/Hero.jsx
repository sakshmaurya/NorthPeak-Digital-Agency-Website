import { motion } from "framer-motion";
import FloatingDots from "./FloatingDots";
import {
  ArrowRight,
  Play,
  Star,
} from "lucide-react";

import HeroImage from "../assets/hero.webp";


export default function Hero() {
  return (
    <section
      id="home"
      className="
      relative
      overflow-hidden
      bg-[#020817]
      text-white
      pt-32
      pb-20
      "
    >

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <FloatingDots />


        <div
          className="
          absolute
          -top-40
          -left-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-blue-600/20
          blur-[120px]
          "
        />


        <div
          className="
          absolute
          bottom-0
          right-0
          w-[450px]
          h-[450px]
          rounded-full
          bg-cyan-500/10
          blur-[120px]
          "
        />


        <div
          className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(37,99,235,.12),transparent_70%)]
          "
        />

      </div>



      <div className="
      relative
      max-w-7xl
      mx-auto
      px-6
      ">


        <div className="
        grid
        lg:grid-cols-2
        gap-16
        items-center
        ">


          {/* LEFT */}

          <motion.div

          initial={{
            opacity:0,
            x:-30
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:.5
          }}

          >


            <div
            className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-blue-500/30
            bg-blue-500/10
            px-5
            py-2
            text-blue-400
            text-sm
            "
            >

              <Star size={16} fill="currentColor"/>

              WEB DEVELOPMENT & DIGITAL SOLUTIONS

            </div>



            <h1
            className="
            mt-8
            text-5xl
            md:text-6xl
            lg:text-7xl
            font-extrabold
            leading-tight
            "
            >

              Build.

              <br/>

              Optimize.


              <span
              className="
              block
              bg-gradient-to-r
              from-blue-400
              via-cyan-400
              to-blue-600
              bg-clip-text
              text-transparent
              "
              >

              Grow.

              </span>

            </h1>



            <p
            className="
            mt-8
            max-w-xl
            text-lg
            leading-8
            text-slate-300
            "
            >

              NorthPeak Digital builds high-performance websites,
              web applications, and digital experiences that
              help businesses generate more leads, increase
              conversions and scale faster.

            </p>



            <div
            className="
            mt-10
            flex
            flex-wrap
            gap-5
            "
            >


              <a
              href="#contact"
              aria-label="Get Free Proposal"
              className="
              rounded-full
              bg-blue-600
              px-8
              py-4
              font-semibold
              flex
              items-center
              gap-2
              shadow-xl
              shadow-blue-600/30
              hover:bg-blue-500
              transition
              "
              >

                Get Free Proposal

                <ArrowRight size={18}/>

              </a>



              <a
              href="#services"
              aria-label="Explore Services"
              className="
              rounded-full
              border
              border-slate-700
              bg-slate-900
              px-8
              py-4
              flex
              items-center
              gap-2
              hover:border-blue-500
              transition
              "
              >

                <Play size={18}/>

                Explore Services

              </a>


            </div>


          </motion.div>





          {/* RIGHT IMAGE */}


          <motion.div

          initial={{
            opacity:0,
            x:40
          }}

          animate={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:.6
          }}

          className="relative"

          >


            <img
            src={HeroImage}
            alt="NorthPeak Digital dashboard preview"
            width="700"
            height="500"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="
            rounded-[32px]
            border
            border-slate-800
            shadow-[0_30px_60px_rgba(37,99,235,.20)]
            "
            />



            <div
            className="
            hidden
            lg:block
            absolute
            -bottom-8
            -left-8
            rounded-3xl
            border
            border-slate-700
            bg-slate-900/90
            backdrop-blur-xl
            p-6
            "
            >

              <p className="text-slate-400 text-sm">
              Average Growth
              </p>

              <h2 className="
              text-4xl
              font-bold
              text-blue-400
              mt-2
              ">
              +180%
              </h2>


              <p className="text-slate-500 text-sm">
              Client conversions
              </p>

            </div>


          </motion.div>


        </div>


      </div>


    </section>
  );
}