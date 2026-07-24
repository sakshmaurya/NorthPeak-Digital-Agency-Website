import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  const links = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];


  return (

<header
className={`
fixed top-0 left-0 w-full z-[9999]
transition-all duration-500
${
scrolled
?
"bg-slate-950/90 backdrop-blur-xl shadow-2xl border-b border-white/10"
:
"bg-slate-950/70 backdrop-blur-md"
}
`}
>

<div className="
max-w-7xl mx-auto
px-5 sm:px-8
h-20
flex items-center justify-between
">


{/* Logo */}

<a
href="#home"
className="flex items-center gap-3 group"
>

<div
className="
relative
p-1
rounded-2xl
bg-gradient-to-br
from-blue-500
to-purple-600
"
>

<img
src="/logo.jpg"
alt="NorthPeak Digital"
className="
h-10
w-10
sm:h-12
sm:w-12
rounded-xl
object-cover
"
/>

</div>


<div>
<h1
className="
text-xl
sm:text-2xl
font-extrabold
text-white
tracking-wide
"
>
NorthPeak
</h1>

<p
className="
hidden sm:block
text-[11px]
text-blue-300
tracking-widest
uppercase
"
>
Digital Agency
</p>

</div>

</a>



{/* Desktop Links */}

<nav
className="
hidden lg:flex
items-center
gap-2
bg-white/5
border
border-white/10
rounded-full
px-3
py-2
"
>

{
links.map((link)=>(
<a
key={link.name}
href={link.href}
className="
px-4
py-2
rounded-full
text-sm
font-medium
text-slate-300
hover:text-white
hover:bg-white/10
transition-all
duration-300
"
>

{link.name}

</a>
))
}

</nav>




{/* CTA */}

<a
href="#contact"
className="
hidden lg:flex
items-center
gap-2
rounded-full
bg-gradient-to-r
from-blue-600
to-purple-600
px-6
py-3
text-white
font-semibold
shadow-lg
shadow-blue-600/30
hover:scale-105
transition-all
duration-300
"
>

Start Project

<ArrowRight size={18}/>

</a>



{/* Mobile Button */}

<button

onClick={()=>setMenuOpen(!menuOpen)}

className="
lg:hidden
h-11
w-11
flex
items-center
justify-center
rounded-full
bg-white/10
border
border-white/10
text-white
"

>

{
menuOpen
?
<X size={25}/>
:
<Menu size={25}/>
}

</button>


</div>




{/* Mobile Menu */}

<AnimatePresence>

{
menuOpen &&

<motion.div

initial={{
opacity:0,
height:0
}}

animate={{
opacity:1,
height:"auto"
}}

exit={{
opacity:0,
height:0
}}

className="
lg:hidden
overflow-hidden
bg-slate-950
border-t
border-white/10
"

>

<div
className="
p-6
space-y-3
"
>


{
links.map((link)=>(

<a

key={link.name}

href={link.href}

onClick={()=>setMenuOpen(false)}

className="
block
px-4
py-3
rounded-xl
text-slate-300
hover:text-white
hover:bg-white/10
transition
"

>

{link.name}

</a>

))
}



<a
href="#contact"
onClick={()=>setMenuOpen(false)}
className="
block
text-center
rounded-xl
bg-gradient-to-r
from-blue-600
to-purple-600
py-3
text-white
font-semibold
"
>

Start Project

</a>


</div>

</motion.div>

}

</AnimatePresence>


</header>

  );
}