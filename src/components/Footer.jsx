import {
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa6";


export default function Footer() {
  return (
    <>
      <footer className="bg-slate-950 text-white pt-24">
        <div className="max-w-7xl mx-auto px-6">

          {/* Top Section */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 pb-16">

            {/* Company */}
            <div>
              <h2 className="text-3xl font-extrabold">
                NorthPeak
                <span className="text-blue-500">.</span>
              </h2>

              <p className="mt-6 text-slate-400 leading-8">
                We build modern digital experiences that help
                businesses grow faster through beautiful websites,
                branding and high-performing web applications.
              </p>

              <div className="flex gap-4 mt-8">

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition"
                >
                  <FaFacebookF size={18} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-600 transition"
                >
                 <FaLinkedinIn size={18} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white hover:text-black transition"
                >
                  <FaGithub size={18} />
                </a>

              </div>

            </div>

            {/* Quick Links */}

            <div>

              <h3 className="text-xl font-bold mb-6">
                Quick Links
              </h3>

              <ul className="space-y-4 text-slate-400">

                <li><a href="#home" className="hover:text-white">Home</a></li>

                <li><a href="#services" className="hover:text-white">Services</a></li>

                <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>

                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>

                <li><a href="#contact" className="hover:text-white">Contact</a></li>

              </ul>

            </div>

            {/* Services */}

            <div>

              <h3 className="text-xl font-bold mb-6">
                Services
              </h3>

              <ul className="space-y-4 text-slate-400">

                <li>Web Development</li>

                <li>UI / UX Design</li>

                <li>SEO Optimization</li>

                <li>Digital Marketing</li>

                <li>E-Commerce Solutions</li>

                <li>App Development</li>

              </ul>

            </div>

            {/* Contact */}

            <div>

              <h3 className="text-xl font-bold mb-6">
                Contact
              </h3>

              <div className="space-y-5 text-slate-400">

                <div className="flex items-center gap-3">

                  <Mail className="text-blue-500"/>

                  hello@northpeakdigital.com

                </div>

                <div className="flex items-center gap-3">

                  <Phone className="text-blue-500"/>

                  +1 (555) 123-4567

                </div>

                <div className="flex items-center gap-3">

                  <MapPin className="text-blue-500"/>

                  New York, USA

                </div>

              </div>

            </div>

          </div>

          {/* Newsletter */}

          <div className="border-t border-slate-800 py-14">

            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

              <div>

                <h3 className="text-3xl font-bold">

                  Stay Updated

                </h3>

                <p className="text-slate-400 mt-3">

                  Subscribe to receive the latest web design,
                  SEO and digital marketing insights.

                </p>

              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-slate-900 border border-slate-700 rounded-full px-6 py-4 w-full sm:w-80 outline-none focus:border-blue-500"
                />

                <button
                  className="rounded-full bg-blue-600 hover:bg-blue-700 px-8 py-4 font-semibold flex items-center justify-center gap-2 transition"
                >

                  Subscribe

                  <Send size={18}/>

                </button>

              </div>

            </div>

          </div>

          {/* Bottom */}

          <div className="border-t border-slate-800 py-8 flex flex-col lg:flex-row justify-between items-center gap-5">

            <p className="text-slate-500 text-center">

              © {new Date().getFullYear()} NorthPeak Digital.
              All Rights Reserved.

            </p>

            <p className="text-slate-500 text-center">

              Built for Digital Heroes Training Task ·{" "}

              <a
                href="https://digitalheroesco.com"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:underline"
              >

                digitalheroesco.com

              </a>

            </p>

          </div>

        </div>
      </footer>

      {/* Back To Top */}

      <a
        href="#home"
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-2xl flex items-center justify-center transition hover:scale-110"
      >

        <ArrowUp />

      </a>
    </>
  );
}