import {createElement,useMemo,useRef,useEffect} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import * as THREE from 'three'

// Shared, non-reactive input state: read every frame, never triggers a React render.
const S={p:0,x:0,y:0}
const GAP=12
const SHAPES=[['icosahedronGeometry',[1.7,1]],['torusKnotGeometry',[1,.3,140,16]],['octahedronGeometry',[1.6,0]],['dodecahedronGeometry',[1.6,0]],['icosahedronGeometry',[1.5,2]]]

function Tunnel({n}){
  const g=useRef()
  const pos=useMemo(()=>{const a=new Float32Array(n*3);for(let i=0;i<n;i++){const r=3+Math.random()*16,t=Math.random()*6.283;a[i*3]=Math.cos(t)*r;a[i*3+1]=Math.sin(t)*r;a[i*3+2]=8-Math.random()*(SHAPES.length*GAP+30)}return a},[n])
  useFrame((_,d)=>{g.current.rotation.z+=d*.03})
  return <points ref={g}><bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={n} itemSize={3}/></bufferGeometry>
    <pointsMaterial size={.06} color="#ffb9ad" transparent opacity={.75} depthWrite={false} blending={THREE.AdditiveBlending}/></points>
}

function Shape({i}){
  const mesh=useRef(),core=useRef(),ring=useRef(),mats=useRef([])
  const [geo,args]=SHAPES[i%SHAPES.length],z=-i*GAP,col=i%2?'#7a8cff':'#ff6a5c'
  useFrame(({camera,clock},d)=>{
    mesh.current.rotation.x+=d*.18;mesh.current.rotation.y+=d*.28
    core.current.rotation.y-=d*.4;ring.current.rotation.z+=d*.25
    const near=Math.min(1,Math.abs(camera.position.z-z)/6) // fade out as the camera flies through
    const pulse=1+Math.sin(clock.elapsedTime*1.2+i)*.04
    mesh.current.scale.setScalar(pulse)
    mats.current.forEach((m,k)=>{if(m)m.opacity=[.5,.18,.3][k]*near})
  })
  return <group position={[i%2?-4.3:4.3,i===0?.2:0,z]}>
    <mesh ref={mesh}>{createElement(geo,{args})}<meshBasicMaterial ref={m=>mats.current[0]=m} wireframe color={col} transparent/></mesh>
    <mesh ref={core} scale={.55}>{createElement(geo,{args})}<meshBasicMaterial ref={m=>mats.current[1]=m} color={col} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></mesh>
    <mesh ref={ring} rotation-x={1.15}><torusGeometry args={[2.6,.012,8,120]}/><meshBasicMaterial ref={m=>mats.current[2]=m} color="#ffffff" transparent/></mesh>
  </group>
}

function Rig({still}){
  useFrame(({camera},d)=>{
    if(still)return
    const k=Math.min(1,d*4),tz=7-S.p*(SHAPES.length-.6)*GAP
    camera.position.z+=(tz-camera.position.z)*k
    camera.position.x+=(S.x*.9-camera.position.x)*k
    camera.position.y+=(-S.y*.6-camera.position.y)*k
    camera.rotation.z+=(-S.x*.04-camera.rotation.z)*k
  })
  return null
}

export default function Scene({still}){
  const small=typeof innerWidth!=='undefined'&&innerWidth<800
  useEffect(()=>{
    const sc=()=>{const m=document.documentElement.scrollHeight-innerHeight;S.p=m>0?Math.min(1,scrollY/m):0}
    const mv=e=>{S.x=e.clientX/innerWidth*2-1;S.y=e.clientY/innerHeight*2-1}
    sc();addEventListener('scroll',sc,{passive:true});addEventListener('pointermove',mv,{passive:true})
    return()=>{removeEventListener('scroll',sc);removeEventListener('pointermove',mv)}
  },[])
  return <div className="scene" aria-hidden="true">
    <Canvas dpr={[1,small?1.25:1.75]} camera={{fov:55,position:[0,0,7]}} frameloop={still?'demand':'always'} gl={{antialias:!small,powerPreference:'high-performance'}}>
      <fog attach="fog" args={['#0b0910',10,42]}/>
      <Tunnel n={small?700:2400}/>
      {SHAPES.map((_,i)=><Shape key={i} i={i}/>)}
      <Rig still={still}/>
    </Canvas></div>
}
