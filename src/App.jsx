import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const Stats = lazy(() => import("./components/Stats"));
const Services = lazy(() => import("./components/Services"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Pricing = lazy(() => import("./components/Pricing"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));


function App() {
  return (
    <div className="overflow-x-hidden">

      <Navbar />

      <Hero />


      <Suspense
        fallback={
          <div className="h-40 flex items-center justify-center">
            Loading...
          </div>
        }
      >

        <Stats />

        <Services />

        <Testimonials />

        <Pricing />

        <Contact />

        <Footer />

      </Suspense>


    </div>
  );
}

export default App;