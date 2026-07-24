import { motion } from "framer-motion";


const dots = [
  {x:"8%", y:"20%", size:12, delay:0},
  {x:"20%", y:"65%", size:8, delay:1},
  {x:"35%", y:"30%", size:10, delay:2},
  {x:"50%", y:"75%", size:9, delay:.5},
  {x:"65%", y:"25%", size:12, delay:1.5},
  {x:"78%", y:"60%", size:8, delay:2.5},
  {x:"90%", y:"35%", size:10, delay:1},
  {x:"15%", y:"85%", size:9, delay:3},
  {x:"85%", y:"85%", size:12, delay:2},
  {x:"55%", y:"45%", size:7, delay:1},
];


export default function FloatingDots(){

return(

<div className="absolute inset-0 overflow-hidden pointer-events-none">

{
dots.map((dot,index)=>(

<motion.span

key={index}

initial={{
opacity:0.5,
y:0
}}

animate={{
y:[0,-40,0],
opacity:[0.4,1,0.4]
}}

transition={{
duration:5,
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
bg-cyan-300
shadow-xl
shadow-cyan-400/70
"

/>

))

}

</div>

)

}