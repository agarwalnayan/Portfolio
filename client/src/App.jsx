import {useEffect,useState} from 'react'
import {motion,AnimatePresence,useScroll,useSpring,useReducedMotion} from 'framer-motion'
import Scene from './Scene.jsx'
import {Scramble,Typing,Reveal,Tilt,Magnetic} from './ui.jsx'
import local from './data/projects.json'
import C from './data/content.json'

const GH='https://github.com/agarwalnayan',LI='https://www.linkedin.com/in/nayanagarwal09/',MAIL='agarwalnayan480@gmail.com'
const Sec=({t,children})=><><h3 className="ct">{t}</h3>{children}</>
const List=({a})=><ul>{a.map((x,i)=><li key={i}>{x}</li>)}</ul>
const Chips=({a})=><ul className="chips">{a.map(x=><li key={x}>{x}</li>)}</ul>
const Fig=({s})=><figure className="cf"><img src={s.src} alt={s.cap} loading="lazy"/><figcaption>{s.cap}</figcaption></figure>

function Case({p}){
  return <>
    <button className="back" onClick={()=>history.back()}>← Back</button>
    <span className="badge">{p.badge}</span><h2>{p.name}</h2>
    <div className="btns">{p.live&&<a className="btn p" href={p.live} target="_blank" rel="noopener">Visit live site</a>}<a className="btn" href={p.gh} target="_blank" rel="noopener">GitHub repository</a></div>
    <div className="status"><b>Status:</b> {p.status}</div>
    {p.photos?.length>0&&<><Fig s={p.photos[0]}/>{p.photos.length>1&&<div className="cg">{p.photos.slice(1).map(s=><Fig key={s.src} s={s}/>)}</div>}</>}
    <Sec t="The problem"><p>{p.problem}</p></Sec><Sec t="My role"><p>{p.role}</p></Sec>
    <Sec t="Stack"><Chips a={p.stack}/></Sec>
    <Sec t="How it fits together"><pre className="diagram" aria-label="Architecture diagram">{p.arch}</pre></Sec>
    <Sec t="What it does"><List a={p.feats}/></Sec><Sec t="Hard parts"><List a={p.chal}/></Sec><Sec t="Decisions I made"><List a={p.dec}/></Sec>
  </>
}

function Contact(){
  const [st,setSt]=useState('idle')
  const send=async e=>{
    e.preventDefault();setSt('sending')
    try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(e.target)))});setSt(r.ok?'ok':'err');if(r.ok)e.target.reset()}catch{setSt('err')}
  }
  return <form className="form" onSubmit={send}>
    <label>Name<input name="name" required maxLength="80" autoComplete="name"/></label>
    <label>Email<input name="email" type="email" required autoComplete="email"/></label>
    <label className="full">Message<textarea name="message" required minLength="5" maxLength="2000" rows="4"/></label>
    <input name="website" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true"/>
    <button className="btn p" disabled={st==='sending'}>{st==='sending'?'Sending…':'Send message'}</button>
    <p role="status" className="fs">{st==='ok'&&'Thanks, I’ll get back to you soon.'}{st==='err'&&<>Couldn’t send that. Please email <a href={'mailto:'+MAIL}>{MAIL}</a>.</>}</p>
  </form>
}

export default function App(){
  const rm=useReducedMotion(),[projects,setProjects]=useState(local),[open,setOpen]=useState(null)
  const {scrollYProgress}=useScroll(),bar=useSpring(scrollYProgress,{stiffness:120,damping:25})
  useEffect(()=>{fetch('/api/projects').then(r=>r.ok?r.json():Promise.reject()).then(d=>Array.isArray(d)&&d.length&&setProjects(d)).catch(()=>{})},[])
  useEffect(()=>{const f=()=>{const m=location.hash.match(/^#case-(.+)$/);setOpen(m?m[1]:null)};f();addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  useEffect(()=>{document.body.style.overflow=open?'hidden':''},[open])
  useEffect(()=>{const k=e=>e.key==='Escape'&&open&&history.back();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[open])
  const cur=projects.find(p=>p.id===open)

  return <>
    <Scene still={rm}/><motion.div className="bar" style={{scaleX:bar}}/>
    <header className="nav"><div className="wrap"><b>Nayan A.</b><nav aria-label="Primary"><ul>
      {[['work','Work'],['skills','Skills'],['beyond','Beyond code'],['moments','Moments'],['about','About'],['contact','Contact']].map(([h,l])=><li key={h}><a href={'#'+h}>{l}</a></li>)}</ul></nav></div></header>
    <main>
      <section id="hero"><div className="wrap hero">
        <motion.img className="av" src="/img/me.jpg" alt="Portrait of Nayan Agarwal" width="84" height="84" initial={rm?false:{scale:0,rotate:-90}} animate={{scale:1,rotate:0}} transition={{type:'spring',delay:.1}}/>
        <div className="hero-intro">
          <h1 aria-label="Nayan Agarwal">Nayan Agarwal</h1>
          <p className="hero-subheading">Software Developer | Full-Stack Developer</p>
          <p className="term"><Typing lines={['Full-stack developer','Aspiring software engineer','React · Node.js · MongoDB']}/></p>
          <p className="hi">I build and deploy practical web applications, combining frontend engineering, backend development and real-world problem solving.</p>
          <p className="sm">BCA student, class of 2027, Siliguri. Looking for software engineering internships and full-time roles.</p>
          <div className="btns">
            <Magnetic><a className="btn p" href="#work">Explore My Work</a></Magnetic>
            <Magnetic><a className="btn" href="/Nayan_Agarwal_CV.pdf" download>Download Resume</a></Magnetic>
            <a className="btn" href={'mailto:'+MAIL}>Contact Me</a>
          </div>
          <div className="soc"><a href={GH} target="_blank" rel="noopener">GitHub</a><a href={LI} target="_blank" rel="noopener">LinkedIn</a></div>
        </div>
        <div className="proof"><div><b>In production</b>a full-stack app with real users and payments</div><div><b>8 projects</b>public on GitHub</div><div><b>5th place</b>ethical hacking contest</div><div><b>300+</b>students saw my live demo</div></div>
      </div></section>

      <section id="work"><div className="wrap"><h2><Scramble text="Work"/></h2><p className="sub">Open a project for the full story: what I built, how it fits together, and what’s unfinished.</p>
        <div className="grid">{projects.map((p,i)=><Reveal key={p.id} className={i===0?'span':''} delay={(i%2)*.08}>
          <Tilt layoutId={'c-'+p.id} className={'card'+(i===0?' big':'')} onClick={()=>{location.hash='case-'+p.id}}>
            <span className={'badge'+(p.badge.startsWith('Live')||p.badge.endsWith('live')?' l':'')}>{p.badge}</span><h3>{p.name}</h3><p>{p.short}</p><Chips a={p.stack}/><span className="more">Read the case study →</span></Tilt></Reveal>)}</div></div></section>

      <section id="engineering"><div className="wrap"><h2><Scramble text="How I engineer"/></h2><p className="sub">The habits you can check in my code, not just claim.</p><Reveal><div className="tl">{C.engineering.map(r=><div key={r.t}><b>{r.t}</b><span>{r.d}</span></div>)}</div></Reveal></div></section>

      <section id="skills"><div className="wrap"><h2><Scramble text="What I work with"/></h2><div className="stack">{C.skills.map((g,i)=><Reveal key={g.h} delay={i*.06}><div className="sk"><h3>{g.h}</h3><Chips a={g.items}/></div></Reveal>)}</div></div></section>

      <section id="beyond"><div className="wrap"><h2><Scramble text="Beyond the code"/></h2><Reveal><div className="tl">{C.beyond.map(r=><div key={r.t}><b>{r.t}</b><span>{r.d}</span></div>)}</div></Reveal></div></section>

      <section id="moments"><div className="wrap"><h2><Scramble text="Moments"/></h2><p className="sub">Hackathons, community events and the bridge-course demo.</p>
        <div className="gal">{C.gallery.map((g,i)=><Reveal key={g.k} className={'g'+(g.wide?' w':'')} delay={(i%4)*.05}><figure><img src={`/img/${g.k}.jpg`} alt={g.alt} loading="lazy"/><figcaption>{g.cap}</figcaption></figure></Reveal>)}</div></div></section>

      <section id="about"><div className="wrap"><h2><Scramble text="About me"/></h2><div className="about"><Reveal><div>{C.about.map((t,i)=><p key={i}>{t}</p>)}</div></Reveal>
        <Reveal delay={.1}><div className="facts"><img className="me" src="/img/me.jpg" alt="Portrait of Nayan Agarwal" loading="lazy"/><div><b>Based in</b>Siliguri, West Bengal, India</div><div><b>Studying</b>BCA, Inspiria Knowledge Campus, 2023–2027</div><div><b>Looking for</b>Developer internships and full-time roles</div></div></Reveal></div></div></section>

      <section id="contact"><div className="wrap"><h2 className="big"><Scramble text="Hiring? Let’s talk."/></h2>
        <div className="cwrap"><Contact/><div className="btns col"><a className="btn p" href={'mailto:'+MAIL}>{MAIL}</a><a className="btn" href={LI} target="_blank" rel="noopener">LinkedIn</a><a className="btn" href={GH} target="_blank" rel="noopener">GitHub</a><a className="btn" href="/Nayan_Agarwal_CV.pdf" download>Download CV</a></div></div></div></section>
    </main>
    <footer><div className="wrap">© 2026 Nayan Agarwal. Siliguri, India.</div></footer>

    <AnimatePresence>{cur&&<motion.div key="shade" className="shade" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>history.back()}>
      <motion.article layoutId={'c-'+cur.id} className="sheet" role="dialog" aria-modal="true" aria-label={cur.name} onClick={e=>e.stopPropagation()}><Case p={cur}/></motion.article></motion.div>}</AnimatePresence>
  </>
}
