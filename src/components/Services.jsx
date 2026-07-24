import {
  Code2,
  Palette,
  Search,
  ShoppingBag,
  Smartphone,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

import { motion } from "framer-motion";


const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, responsive and scalable websites built with modern technologies.",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Beautiful interfaces designed for better user experience and conversions.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Improve visibility, rankings and attract organic traffic.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    desc: "High-converting online stores built for business growth.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Modern Android and iOS applications with smooth experiences.",
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    desc: "Performance-driven strategies to grow your online presence.",
  },
];



export default function Services(){

return(

<section
id="services"
className="
relative
py-28
bg-[#020617]
overflow-hidden
"
>


{/* Background Glow */}

<div
className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[600px]
h-[300px]
bg-blue-500/20
blur-[140px]
rounded-full
"
/>



<div
className="
relative
max-w-7xl
mx-auto
px-6
"
>


{/* Heading */}

<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.6
}}

className="
text-center
"

>


<span
className="
inline-block
text-blue-400
font-semibold
uppercase
tracking-widest
text-sm
"
>
Our Services
</span>



<h2
className="
mt-5
text-4xl
md:text-5xl
font-black
text-white
"
>

Digital Solutions To

<span
className="
block
bg-gradient-to-r
from-blue-400
via-cyan-400
to-purple-500
bg-clip-text
text-transparent
"
>
Grow Your Business
</span>

</h2>



<p
className="
mt-6
max-w-2xl
mx-auto
text-lg
text-slate-400
"
>

We create powerful digital experiences that help brands
increase visibility, improve conversions and scale faster.

</p>


</motion.div>





{/* Cards */}

<div
className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
mt-20
"
>


{
services.map((item,index)=>{

const Icon=item.icon;


return(

<motion.div

key={index}

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
delay:index*.1,
duration:.5
}}

whileHover={{
y:-12
}}

className="
group
relative
rounded-3xl
border
border-white/10
bg-white/5
backdrop-blur-xl
p-8
overflow-hidden
hover:border-blue-500/50
transition-all
duration-300
"

>


{/* Hover Glow */}

<div
className="
absolute
inset-0
bg-gradient-to-br
from-blue-500/10
via-transparent
to-cyan-500/10
opacity-0
group-hover:opacity-100
transition
"
/>



<div
className="
relative
w-16
h-16
rounded-2xl
bg-gradient-to-br
from-blue-600
to-cyan-400
flex
items-center
justify-center
shadow-lg
shadow-blue-500/30
group-hover:scale-110
transition
"
>

<Icon
size={30}
className="text-white"
/>

</div>




<h3
className="
relative
mt-8
text-2xl
font-bold
text-white
"
>

{item.title}

</h3>




<p
className="
relative
mt-4
leading-8
text-slate-400
"
>

{item.desc}

</p>




<button

className="
relative
mt-8
flex
items-center
gap-2
text-blue-400
font-semibold
group-hover:text-cyan-400
transition
"

>

Learn More

<ArrowUpRight
size={18}
className="
group-hover:translate-x-1
group-hover:-translate-y-1
transition
"
/>

</button>



</motion.div>


)

})

}


</div>


</div>


</section>

);

}