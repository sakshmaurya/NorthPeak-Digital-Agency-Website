import { motion } from "framer-motion";

const dots = [
  {x:"8%", y:"20%", size:8, delay:0},
  {x:"20%", y:"65%", size:6, delay:1},
  {x:"35%", y:"30%", size:7, delay:2},
  {x:"50%", y:"75%", size:6, delay:.5},
  {x:"65%", y:"25%", size:8, delay:1.5},
  {x:"78%", y:"60%", size:6, delay:2.5},
  {x:"90%", y:"35%", size:7, delay:1},
];


export default function FloatingDots(){

return (

<div
className="
absolute
inset-0
overflow-hidden
pointer-events-none
"
>

{
dots.map((dot,index)=>(

<motion.span

key={index}

animate={{
  y:[0,-20,0],
  opacity:[0.25,0.6,0.25]
}}

transition={{
 duration:8,
 repeat:Infinity,
 delay:dot.delay,
 ease:"easeInOut"
}}

style={{
 left:dot.x,
 top:dot.y,
 width:dot.size,
 height:dot.size
}}

className="
absolute
rounded-full
bg-cyan-300/70
"
/>

))

}

</div>

)

}