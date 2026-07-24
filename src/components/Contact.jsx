import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState("");
    const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length !== 0) return;

    setSuccess("✅ Thank you! We'll contact you within 24 hours.");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };
    return (

<section
id="contact"
className="py-28 bg-slate-950 text-white"
>

<div className="max-w-7xl mx-auto px-6">

<div className="grid lg:grid-cols-2 gap-20 items-center">

<motion.div

initial={{opacity:0,x:-40}}
whileInView={{opacity:1,x:0}}
viewport={{once:true}}

>

<span className="text-blue-400 uppercase tracking-widest font-semibold">

Contact Us

</span>

<h2 className="text-5xl font-bold mt-5">

Let's Build Something Amazing

</h2>

<p className="text-slate-400 mt-6 leading-8">

Have an idea?

Need a modern website?

Send us a message and our team will get back to you within 24 hours.

</p>

<div className="space-y-8 mt-12">

<div className="flex gap-4">

<Mail className="text-blue-500"/>

<div>

<h4>Email</h4>

<p className="text-slate-400">

hello@northpeakdigital.com

</p>

</div>

</div>

<div className="flex gap-4">

<Phone className="text-blue-500"/>

<div>

<h4>Phone</h4>

<p className="text-slate-400">

+1 (555) 123-4567

</p>

</div>

</div>

<div className="flex gap-4">

<MapPin className="text-blue-500"/>

<div>

<h4>Location</h4>

<p className="text-slate-400">

New York, USA

</p>

</div>

</div>

</div>

</motion.div>
<motion.form
  onSubmit={handleSubmit}
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  className="bg-white rounded-3xl p-8 shadow-2xl text-slate-900"
>

  <h3 className="text-3xl font-bold mb-2">
    Send us a Message
  </h3>

  <p className="text-slate-500 mb-8">
    Fill out the form and we'll get back to you shortly.
  </p>

  {/* Name */}

  <div className="mb-6">

    <label className="block mb-2 font-medium">
      Full Name
    </label>

    <input
      type="text"
      name="name"
      placeholder="John Doe"
      value={form.name}
      onChange={handleChange}
      aria-invalid={!!errors.name}
      className={`w-full rounded-xl border-2 p-4 outline-none transition ${
        errors.name
          ? "border-red-500"
          : "border-slate-300 focus:border-blue-600"
      }`}
    />

    {errors.name && (
      <p className="text-red-500 text-sm mt-2">
        {errors.name}
      </p>
    )}

  </div>

  {/* Email */}

  <div className="mb-6">

    <label className="block mb-2 font-medium">
      Email Address
    </label>

    <input
      type="email"
      name="email"
      placeholder="john@example.com"
      value={form.email}
      onChange={handleChange}
      aria-invalid={!!errors.email}
      className={`w-full rounded-xl border-2 p-4 outline-none transition ${
        errors.email
          ? "border-red-500"
          : "border-slate-300 focus:border-blue-600"
      }`}
    />

    {errors.email && (
      <p className="text-red-500 text-sm mt-2">
        {errors.email}
      </p>
    )}

  </div>
    {/* Message */}

  <div className="mb-6">

    <label className="block mb-2 font-medium">
      Your Message
    </label>

    <textarea
      rows="6"
      name="message"
      placeholder="Tell us about your project..."
      value={form.message}
      onChange={handleChange}
      aria-invalid={!!errors.message}
      className={`w-full rounded-xl border-2 p-4 outline-none resize-none transition ${
        errors.message
          ? "border-red-500"
          : "border-slate-300 focus:border-blue-600"
      }`}
    />

    {errors.message && (
      <p className="mt-2 text-sm text-red-500">
        {errors.message}
      </p>
    )}

  </div>

  {/* Success Message */}

  {success && (
    <div className="mb-6 rounded-xl border border-green-300 bg-green-100 px-4 py-3 text-green-700">
      {success}
    </div>
  )}

  {/* Submit Button */}

  <button
    type="submit"
    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 transition-all duration-300 py-4 text-white font-semibold flex items-center justify-center gap-2 hover:scale-[1.02]"
  >
    Send Message

    <Send size={18} />
  </button>

</motion.form>

</div>

</div>

</section>

);
}