import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "TechNova",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "NorthPeak Digital completely transformed our website. We saw a significant increase in leads within just a few weeks.",
  },
  {
    name: "Michael Brown",
    company: "Growth Labs",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "The team delivered beyond our expectations. Clean design, excellent performance, and fantastic communication.",
  },
  {
    name: "Emily Wilson",
    company: "Bright Studio",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Professional, creative, and always on time. Our new website helped improve conversions and customer trust.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-blue-400 font-semibold uppercase tracking-wider">
            Testimonials
          </span>

          <h2 className="mt-4 text-5xl font-extrabold">
            Loved by Businesses
            <span className="text-blue-400"> Worldwide</span>
          </h2>

          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            We help companies build modern digital experiences that
            drive measurable business growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-slate-700 bg-white/5 backdrop-blur-md p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="text-blue-400" size={38} />

              <p className="mt-6 text-slate-300 leading-8">
                "{item.review}"
              </p>

              <div className="flex mt-6 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#FFD700"
                    color="#FFD700"
                  />
                ))}
              </div>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full border-2 border-blue-500"
                />

                <div>
                  <h4 className="font-bold text-lg">
                    {item.name}
                  </h4>

                  <p className="text-slate-400">
                    {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}