import {useEffect,useRef,useState} from 'react'
import {motion,useInView,useMotionValue,useSpring,useTransform,useReducedMotion} from 'framer-motion'

const GLYPHS='!<>-_/[]{}=+*^?#01'
export function Scramble({text,as:T='span'}){
  const ref=useRef(),seen=useInView(ref,{once:true,margin:'-10%'}),rm=useReducedMotion(),[t,setT]=useState(text)
  useEffect(()=>{
    if(!seen||rm)return
    let f=0;const id=setInterval(()=>{f++;setT([...text].map((c,i)=>c===' '||i<f/2?c:GLYPHS[Math.random()*GLYPHS.length|0]).join(''));if(f>=text.length*2){clearInterval(id);setT(text)}},28)
    return()=>clearInterval(id)
  },[seen])
  return <T ref={ref} aria-label={text}>{t}</T>
}

export function Typing({lines}){
  const rm=useReducedMotion(),[s,setS]=useState(rm?lines[0]:'')
  useEffect(()=>{
    if(rm)return
    let i=0,j=0,del=false,id
    const tick=()=>{const L=lines[i];j+=del?-1:1;setS(L.slice(0,j));let w=del?22:55
      if(!del&&j===L.length){del=true;w=1500}else if(del&&j===0){del=false;i=(i+1)%lines.length;w=300}
      id=setTimeout(tick,w)}
    id=setTimeout(tick,700);return()=>clearTimeout(id)
  },[])
  return <span>{s}<i className="caret"/></span>
}

export function Reveal({children,className,delay=0}){
  const rm=useReducedMotion()
  return <motion.div className={className} style={{transformPerspective:900}} initial={rm?false:{opacity:0,y:50,rotateX:14}}
    whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true,margin:'-8%'}} transition={{duration:.8,delay,ease:[.2,.8,.2,1]}}>{children}</motion.div>
}

export function Tilt({children,className,layoutId,onClick}){
  const rm=useReducedMotion(),x=useMotionValue(0),y=useMotionValue(0),sp={stiffness:220,damping:20}
  const rmTouch=useRef(false)
  useEffect(()=>{rmTouch.current=('ontouchstart' in window)||window.navigator.maxTouchPoints>0},[])
  const rx=useSpring(useTransform(y,[-.5,.5],[8,-8]),sp),ry=useSpring(useTransform(x,[-.5,.5],[-8,8]),sp)
  const move=e=>{if(rm||rmTouch.current)return;const b=e.currentTarget.getBoundingClientRect(),u=(e.clientX-b.left)/b.width,v=(e.clientY-b.top)/b.height
    x.set(u-.5);y.set(v-.5);e.currentTarget.style.setProperty('--mx',u*100+'%');e.currentTarget.style.setProperty('--my',v*100+'%')}
  return <motion.button layoutId={layoutId} className={className} onClick={onClick} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}}
    style={{rotateX:rx,rotateY:ry,transformPerspective:900}}>{children}</motion.button>
}

export function Magnetic({children}){
  const rm=useReducedMotion(),x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:180,damping:14}),sy=useSpring(y,{stiffness:180,damping:14})
  return <motion.span style={{x:sx,y:sy,display:'inline-block'}} onPointerMove={e=>{if(rm)return;const b=e.currentTarget.getBoundingClientRect();x.set((e.clientX-b.left-b.width/2)*.3);y.set((e.clientY-b.top-b.height/2)*.3)}}
    onPointerLeave={()=>{x.set(0);y.set(0)}}>{children}</motion.span>
}
