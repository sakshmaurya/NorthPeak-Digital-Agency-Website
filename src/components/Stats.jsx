import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  TrendingUp,
  Star
} from "lucide-react";


const stats = [
  {
    icon: Briefcase,
    number: "250+",
    title: "Projects Delivered",
    color: "blue",
  },
  {
    icon: Users,
    number: "120+",
    title: "Happy Clients",
    color: "cyan",
  },
  {
    icon: TrendingUp,
    number: "98%",
    title: "Client Satisfaction",
    color: "green",
  },
  {
    icon: Star,
    number: "5.0",
    title: "Average Rating",
    color: "purple",
  },
];


const animation = {
  hidden:{
    opacity:0,
    y:40
  },
  show:{
    opacity:1,
    y:0
  }
};



export default function Stats(){

return(

<section
className="
relative
py-24
bg-slate-950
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
w-[500px]
h-[300px]
bg-blue-500/20
blur-[120px]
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
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="
text-center
mb-14
"

>

<p
className="
text-blue-400
font-semibold
uppercase
tracking-widest
text-sm
"
>
Our Achievements
</p>


<h2
className="
mt-4
text-4xl
md:text-5xl
font-black
text-white
"
>
Numbers That Speak
</h2>


<p
className="
mt-4
text-slate-400
max-w-2xl
mx-auto
"
>
We help businesses transform ideas into powerful
digital products with measurable results.
</p>


</motion.div>





<div
className="
grid
grid-cols-2
lg:grid-cols-4
gap-6
"
>


{
stats.map((item,index)=>{

const Icon=item.icon;


return(

<motion.div

key={index}

variants={animation}

initial="hidden"

whileInView="show"

transition={{
delay:index*0.15,
duration:.6
}}

viewport={{
once:true
}}

whileHover={{
y:-10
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
text-center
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
to-transparent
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
mx-auto
rounded-2xl
bg-gradient-to-br
from-blue-500
to-cyan-400
flex
items-center
justify-center
shadow-lg
shadow-blue-500/30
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
mt-6
text-4xl
font-black
text-white
"
>

{item.number}

</h3>


<p
className="
relative
mt-3
text-slate-400
font-medium
"
>

{item.title}

</p>



</motion.div>


)

})

}


</div>


</div>


</section>

);

}