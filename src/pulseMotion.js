// Timeline choreography is a visual metaphor, not actual agent execution.
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ease = x => { const t=clamp01(x); return t*t*t*(t*(t*6-15)+10); };
export const mix = (a,b,t) => a+(b-a)*t;
export const REST = [[-1.72,-.15,1.0],[-1.4,1.55,-.55],[1.65,1.15,-.25],[1.58,-.78,1.1]];
export const CUES = [0,1.1,2.4,3.7,5.4];
export const DURATION=6.4;
export function phaseAt(t){ return t<1.1?1:t<2.4?2:t<3.7?3:t<5.4?4:5; }
export function orbPose(index,t,selected=0,playing=false) {
 const p=[...REST[index]];
 if(!playing)return {p,scale:index===selected?1.035:1};
 const gather=ease(t/.9), reveal=ease((t-1.1)/.85), exchange=ease((t-2.55)/.85), release=ease((t-4.25)/1.15);
 const angle=Math.PI*.5+index*Math.PI*.5;
 const collected=[Math.cos(angle)*1.13,Math.sin(angle)*1.13+.15,index%2?.2:1.0];
 p.forEach((_,k)=>p[k]=mix(p[k],collected[k],gather));
 const forward=index===selected?[-1.4,.2,3.4]:[index%2?-2.1:2.12,index<2?1.58:-1.18,-.7];
 p.forEach((_,k)=>p[k]=mix(p[k],forward[k],reveal));
 const spread=[[-1.65,.1,1.3],[-.8,1.6,-.2],[1.25,1.05,.5],[1.5,-.82,1.2]][index];
 p.forEach((_,k)=>p[k]=mix(p[k],spread[k],exchange));
 const settle=[[-2,-.65,.6],[-1.65,1.5,-.5],[1.65,1.48,-.5],[2,-.65,.6]][index];
 p.forEach((_,k)=>p[k]=mix(p[k],settle[k],release));
 return {p,scale:1+(index===selected?.24:0)*reveal*(1-exchange)};
}
