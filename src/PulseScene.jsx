import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {orbPose,phaseAt,DURATION,ease} from './pulseMotion.js';
const SOURCE='./assets/pulse/approved-agents-v33.png';
const BEAR='./assets/pulse/bear-round-paws.png';
// Exact crops of the four approved original orbs. No re-drawn brand marks.
const CROPS=[[454,465,117],[431,177,86],[1111,333,93],[1082,561,100]];
const COLORS=[0x999aff,0xf2b18a,0x88d4db,0x729ff0];

export default function PulseScene({enabled,selected,request,cue,onPhase,onReady,onSelect,language}) {
 const mount=useRef(null), api=useRef(null), props=useRef({});
 props.current={enabled,selected,onPhase,onReady,onSelect};
 const [error,setError]=useState(false);
 useEffect(()=>{
  const el=mount.current; let disposed=false,raf=0,active=true,visible=true,last=0,time=0,playing=false,timeline=0,selection=0,lastPhase=-1,gatePassed=false;
  const resources=[],textures=[]; let renderer,pmrem,environment,room;
  const keep=x=>(resources.push(x),x);
  const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(37,1,.1,60);camera.position.set(0,.1,10.2);
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2(9,9),mouse=new THREE.Vector2(),follow=new THREE.Vector2();
  let picking=[];
  const emitPhase=p=>{if(p!==lastPhase){lastPhase=p;el.dataset.phase=String(p);props.current.onPhase(p)}};
  const draw=()=>renderer?.render(scene,camera);
  const dispose=()=>{disposed=true;cancelAnimationFrame(raf);resources.forEach(x=>x.dispose?.());textures.forEach(x=>x.dispose());environment?.dispose();pmrem?.dispose();room?.dispose();renderer?.dispose();renderer?.domElement.remove();scene.clear()};
  try {
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
   renderer.setClearColor(0x080b10,0);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
   renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
   renderer.domElement.setAttribute('aria-hidden','true');el.appendChild(renderer.domElement);
   pmrem=new THREE.PMREMGenerator(renderer);room=new RoomEnvironment();environment=pmrem.fromScene(room,.06);scene.environment=environment.texture;
   room.dispose();room=null;pmrem.dispose();pmrem=null;
   const key=new THREE.DirectionalLight(0xffecd8,3.8);key.position.set(-4,6,5);scene.add(key);
   const fill=new THREE.DirectionalLight(0x6883b7,2.1);fill.position.set(5,1,-2);scene.add(fill,new THREE.AmbientLight(0x93a2b7,.4));
   const world=new THREE.Group();scene.add(world);
   // A dim off-axis planet creates depth, not another decorative orbit.
   const planet=new THREE.Mesh(keep(new THREE.SphereGeometry(4.1,64,48)),keep(new THREE.ShaderMaterial({vertexShader:'varying vec3 vN;varying vec3 vP;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 vN;varying vec3 vP;void main(){vec3 n=normalize(vN);float rim=pow(1.-max(0.,dot(n,normalize(-vP))),5.);float side=smoothstep(-.45,.65,n.x+n.y*.5);vec3 col=vec3(.012,.016,.022)+vec3(.18,.22,.3)*rim*side;gl_FragColor=vec4(col,1.);}' })));
   planet.position.set(4.0,4.5,-12);scene.add(planet);
   const starsGeo=keep(new THREE.BufferGeometry());const stars=[];let seed=53;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
   for(let i=0;i<80;i++)stars.push((rand()-.5)*24,(rand()-.28)*15,-8-rand()*10);
   starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));scene.add(new THREE.Points(starsGeo,keep(new THREE.PointsMaterial({size:.022,color:0x728295,transparent:true,opacity:.47,sizeAttenuation:true}))));
   const shadow=new THREE.Mesh(keep(new THREE.PlaneGeometry(4.8,1.4)),keep(new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv;void main(){float d=length((vUv-.5)*vec2(1.,1.6));float a=(1.-smoothstep(.1,.52,d))*.38;gl_FragColor=vec4(.28,.31,.37,a);}' })));
   shadow.position.set(0,-2.06,-.3);world.add(shadow);
   const loader=new THREE.TextureLoader();
   const load=url=>new Promise((res,rej)=>loader.load(url,tex=>{if(disposed){tex.dispose();rej(new Error('disposed'));return}tex.colorSpace=THREE.SRGBColorSpace;textures.push(tex);res(tex)},undefined,rej));
   let bear,orbs=[],trails=[],arcs=[],lights=[],loaded=false,arrival=0;
   const positions=[];
   for(let j=0;j<4;j++) {
    const group=new THREE.Group();world.add(group);orbs.push(group);
    const geo=keep(new THREE.SphereGeometry(.59,48,32));
    const shell=new THREE.Mesh(geo,keep(new THREE.MeshPhysicalMaterial({color:0xd5ddef,roughness:.075,metalness:.12,transparent:true,opacity:.16,clearcoat:1,clearcoatRoughness:.035,depthWrite:false,envMapIntensity:1.35})));
    group.add(shell);shell.userData.index=j;picking.push(shell);
    const rim=new THREE.Mesh(keep(new THREE.TorusGeometry(.61,.009,8,96)),keep(new THREE.MeshBasicMaterial({color:COLORS[j],transparent:true,opacity:.22,depthWrite:false})));group.add(rim);rim.position.z=.02;
    const light=new THREE.PointLight(COLORS[j],0,3,2);group.add(light);lights.push(light);
    const lineGeo=keep(new THREE.BufferGeometry());lineGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(50*3),3));
    const line=new THREE.Line(lineGeo,keep(new THREE.LineBasicMaterial({color:COLORS[j],transparent:true,opacity:0,depthWrite:false})));world.add(line);trails.push(line);positions.push([]);
    const arcGeo=keep(new THREE.BufferGeometry());arcGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(19*3),3));
    const arc=new THREE.Line(arcGeo,keep(new THREE.LineBasicMaterial({color:0xd5e7ff,transparent:true,opacity:0,depthWrite:false})));world.add(arc);arcs.push(arc);
   }
   Promise.all([load(SOURCE),load(BEAR)]).then(([atlas,cutout])=>{
    if(disposed)return;
    // A transparent flat character layer, explicitly not a fully rigged 3D bear.
    bear=new THREE.Mesh(keep(new THREE.PlaneGeometry(3.05,3.812)),keep(new THREE.MeshBasicMaterial({map:cutout,transparent:true,alphaTest:.08,depthWrite:true,toneMapped:false})));
    bear.position.set(0,-.35,0);world.add(bear);
    for(let i=0;i<4;i++){
     const [cx,cy,r]=CROPS[i];
     const face=new THREE.Mesh(keep(new THREE.PlaneGeometry(1.01,1.01)),keep(new THREE.ShaderMaterial({transparent:false,depthWrite:true,uniforms:{atlas:{value:atlas},crop:{value:new THREE.Vector4(cx/1536,1-cy/1024,r*1.82/1536,r*1.82/1024)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D atlas;uniform vec4 crop;varying vec2 vUv;void main(){float d=length(vUv-.5);if(d>.495)discard;vec4 tex=texture2D(atlas,crop.xy+(vUv-.5)*crop.zw);gl_FragColor=vec4(tex.rgb,1.-smoothstep(.482,.495,d));\n#include <colorspace_fragment>\n}' })));
     face.position.z=.24;orbs[i].add(face);
    }
    loaded=true;arrival=0;el.dataset.ready='true';props.current.onReady(true);update(0);draw();
   }).catch(()=>{if(!disposed){setError(true);el.dataset.ready='failed';props.current.onReady(false)}});
   const update=dt=>{
    if(playing&&props.current.enabled){timeline=Math.min(DURATION,timeline+dt);if(!gatePassed&&timeline>=3.7){timeline=3.7;playing=false}if(timeline>=DURATION)playing=false;emitPhase(phaseAt(timeline))}
    time+=dt;if(loaded)arrival=props.current.enabled?Math.min(2.2,arrival+dt):2.2;
    selection=props.current.selected;
    const state=timeline>0;
    follow.lerp(mouse,dt?Math.min(1,dt*3):1);
    if(props.current.enabled){camera.position.x=follow.x*.16;camera.position.y=.1+follow.y*.08}camera.lookAt(0,0,0);
    if(loaded&&bear){bear.position.y=-.35; /* grounded: no whole-PNG bobbing */}
    for(let i=0;i<4;i++){
     const pose=orbPose(i,timeline,selection,state);const p=new THREE.Vector3(...pose.p);
     if(!state&&arrival<2.2&&props.current.enabled){const entrance=ease((arrival-i*.14)/1.1);p.z-=5*(1-entrance);p.x+=(i<2?-1:1)*1.1*(1-entrance)}
     if(!state){p.x+=Math.sin(time*.27+i*2)*.045;p.y+=Math.sin(time*.32+i*1.7)*.035}
     orbs[i].position.copy(p);orbs[i].scale.setScalar(pose.scale);
     // Logo plane remains front-facing, glass mesh still has perspective and occlusion.
     orbs[i].quaternion.copy(camera.quaternion);
     orbs[i].children[1].material.opacity=i===selection?.55:.19;
     lights[i].intensity=state&&timeline>2.4&&timeline<3.7?1.0*Math.pow(Math.sin((timeline-2.4)/1.3*Math.PI),2):0;
     const history=positions[i];history.unshift(p.clone());if(history.length>50)history.pop();
     const attr=trails[i].geometry.attributes.position;
     for(let n=0;n<50;n++){const q=history[Math.min(n,history.length-1)]||p;attr.setXYZ(n,q.x,q.y,q.z)}attr.needsUpdate=true;
     trails[i].material.opacity=playing&&timeline<3.55?.20:0;
    }
    // A single short handoff pulse travels between pairs. No strobe or looping storm.
    for(let i=0;i<4;i++) {
     const start=2.65+i*.23,env=Math.max(0,1-Math.abs(timeline-start)/.22);
     const a=orbs[i].position.clone(),b=orbs[(i+1)%4].position.clone(),dir=b.clone().sub(a).normalize();
     a.addScaledVector(dir,.64);b.addScaledVector(dir,-.64);
     const attr=arcs[i].geometry.attributes.position;
     for(let n=0;n<19;n++){const f=n/18,q=a.clone().lerp(b,f);q.y+=Math.sin(f*Math.PI)*Math.sin(n*2.76+i)*.07;attr.setXYZ(n,q.x,q.y,q.z)}attr.needsUpdate=true;arcs[i].material.opacity=props.current.enabled?env*.85:0;
    }
    el.dataset.time=timeline.toFixed(2);
   };
   const resize=()=>{const {width,height}=el.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.position.z=width<700?10.7:8.7;camera.updateProjectionMatrix();update(0);draw()};
   const observer=new ResizeObserver(resize);observer.observe(el);
   const visibility=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible){last=0;wake()}},{threshold:.02});visibility.observe(el);
   const wake=()=>{cancelAnimationFrame(raf);if(disposed||!active||!visible)return;raf=requestAnimationFrame(loop)};
   const loop=now=>{if(disposed)return;const dt=last?Math.min((now-last)/1000,.07):0;last=now;update(props.current.enabled?dt:0);draw();if(active&&visible&&props.current.enabled)raf=requestAnimationFrame(loop)};
   const documentVisibility=()=>{active=!document.hidden;last=0;if(active)wake();else cancelAnimationFrame(raf)};document.addEventListener('visibilitychange',documentVisibility);
   const move=e=>{const r=el.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);mouse.copy(pointer);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(picking)[0];el.style.cursor=hit?'pointer':'default'};
   const leave=()=>{mouse.set(0,0);el.style.cursor='default'};
   const click=e=>{if(!loaded)return;move(e);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(picking)[0];if(hit)props.current.onSelect(hit.object.userData.index)};
   const lost=e=>{e.preventDefault();cancelAnimationFrame(raf);setError(true);props.current.onReady(false)};
   el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);el.addEventListener('click',click);renderer.domElement.addEventListener('webglcontextlost',lost);
   api.current={play(){if(timeline===3.7){gatePassed=true;playing=true}else{timeline=0;gatePassed=false;playing=true;positions.forEach(a=>a.length=0);emitPhase(1)}if(!props.current.enabled){timeline=gatePassed?DURATION:3.7;playing=false;emitPhase(gatePassed?5:4)}update(0);draw();wake()},cue(v){playing=false;gatePassed=v>3.7;timeline=v;emitPhase(v?phaseAt(v):0);positions.forEach(a=>a.length=0);update(0);draw()},wake,reset(){timeline=0;gatePassed=false;playing=false;emitPhase(0);positions.forEach(a=>a.length=0);update(0);draw();wake()}};
   resize();wake();
   return()=>{observer.disconnect();visibility.disconnect();document.removeEventListener('visibilitychange',documentVisibility);el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);el.removeEventListener('click',click);api.current=null;dispose()};
  }catch(e){console.error('Pulse scene:',e);setError(true);props.current.onReady(false);dispose()}
 },[]);
 useEffect(()=>{api.current?.wake()},[enabled,selected]);
 useEffect(()=>{if(request>0)api.current?.play();else api.current?.reset()},[request]);
 useEffect(()=>{if(cue?.value!==undefined)api.current?.cue(cue.value)},[cue]);
 return <div ref={mount} className="pulse-canvas" role="img" aria-label={language==='zh'?'四个原稿 AI 光球与小熊：独立三维球体、分层角色及信号交接':'Four original AI orbs with the bear: 3D spheres, layered character and a signal handoff'}>{error&&<div className="pulse-fallback"><img src={BEAR} alt={language==='zh'?'宇航员小熊':'Astronaut bear'}/><p>{language==='zh'?'三维场景未载入，作品与导航仍可使用。':'3D unavailable. Work and navigation remain accessible.'}</p></div>}</div>;
}
