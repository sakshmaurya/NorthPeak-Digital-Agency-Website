import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";


const plans = [

{
name:"Starter",
price:"$299",
description:"Perfect for startups and personal brands.",
features:[
"Landing Page",
"Responsive Design",
"Basic SEO Setup",
"Contact Form",
"1 Week Support"
]
},


{
name:"Professional",
price:"$799",
description:"Best choice for growing businesses.",
featured:true,
features:[
"Multi-page Website",
"Premium UI/UX Design",
"Advanced SEO",
"Performance Optimization",
"CMS Integration",
"Priority Support"
]
},


{
name:"Enterprise",
price:"Custom",
description:"Complete solution for large businesses.",
features:[
"Unlimited Pages",
"Custom Development",
"API Integration",
"Analytics Dashboard",
"Dedicated Manager",
"Ongoing Maintenance"
]
}

];



export default function Pricing(){

return(

<section
id="pricing"
className="
relative
py-28
bg-[#020617]
overflow-hidden
"
>


{/* Glow */}

<div
className="
absolute
top-0
left-1/2
-translate-x-1/2
w-[600px]
h-[300px]
bg-blue-500/20
blur-[150px]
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

className="
text-center
"

>


<span
className="
text-blue-400
uppercase
tracking-widest
font-semibold
text-sm
"
>

Pricing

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

Simple Plans.
<span
className="
block
bg-gradient-to-r
from-blue-400
to-cyan-400
bg-clip-text
text-transparent
"
>
Powerful Results.
</span>

</h2>


<p
className="
mt-6
text-slate-400
max-w-2xl
mx-auto
text-lg
"
>

Transparent pricing designed to help businesses
build, launch and scale digital products.

</p>


</motion.div>





<div
className="
grid
lg:grid-cols-3
gap-8
mt-20
"
>


{
plans.map((plan,index)=>(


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
delay:index*.15
}}


whileHover={{
y:-12
}}


className={`

relative
rounded-3xl
p-8
border
backdrop-blur-xl
transition-all

${
plan.featured

?

"bg-gradient-to-b from-blue-600 to-blue-800 border-blue-400 shadow-2xl shadow-blue-600/30 scale-105"

:

"bg-white/5 border-white/10 hover:border-blue-500/50"

}

`}


>


{
plan.featured && (

<div
className="
absolute
-top-5
left-1/2
-translate-x-1/2
flex
items-center
gap-2
rounded-full
bg-yellow-400
px-5
py-2
text-sm
font-bold
text-slate-900
"
>

<Sparkles size={16}/>

Most Popular

</div>

)

}



<h3
className="
text-2xl
font-bold
text-white
"
>

{plan.name}

</h3>



<div
className="
mt-6
"
>

<span
className="
text-5xl
font-black
text-white
"
>

{plan.price}

</span>


{
plan.price!=="Custom" &&

<span
className="
text-slate-300
"
>
/project
</span>

}


</div>




<p
className="
mt-5
text-slate-300
"
>

{plan.description}

</p>




<div
className="
mt-8
space-y-4
"
>


{
plan.features.map(feature=>(


<div
key={feature}
className="
flex
items-center
gap-3
text-slate-200
"
>


<div
className="
flex
h-6
w-6
items-center
justify-center
rounded-full
bg-green-500/20
"
>

<Check
size={15}
className="text-green-400"
/>

</div>


<span>
{feature}
</span>


</div>


))

}


</div>




<button

className={`

mt-10
w-full
rounded-full
py-4
font-semibold
transition

${
plan.featured

?

"bg-white text-blue-700 hover:bg-slate-100"

:

"bg-blue-600 text-white hover:bg-blue-500"

}

`}

>

Get Started

</button>



</motion.div>


))

}


</div>


</div>


</section>

);

}