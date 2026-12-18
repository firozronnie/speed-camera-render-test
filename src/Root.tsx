import React from 'react';import {Composition,useCurrentFrame,interpolate,AbsoluteFill} from 'remotion';
const Scene=()=>{const f=useCurrentFrame();const cam=interpolate(f,[0,450],[-300,300]);const zoom=interpolate(f,[0,150,300,450],[1,1.6,1.2,1.8]);const x=200+f*1.4;const cars=Array.from({length:22},(_,i)=>i);
return <AbsoluteFill style={{background:'linear-gradient(#87ceeb,#fde68a)',overflow:'hidden'}}>
<div style={{position:'absolute',inset:0,transform:`translateX(${-cam}px) scale(${zoom})`,transformOrigin:'50% 60%'}}>
{Array.from({length:12},(_,i)=><div key={i} style={{position:'absolute',left:i*180,bottom:700,width:140,height:300+(i%4)*90,background:['#fca5a5','#93c5fd','#fcd34d','#86efac'][i%4],borderRadius:12}}/>)}
<div style={{position:'absolute',left:-400,right:-400,bottom:380,height:320,background:'#374151'}}/>
{Array.from({length:30},(_,i)=><div key={i} style={{position:'absolute',left:i*90,bottom:530,width:50,height:10,background:'#fff'}}/>)}
{cars.map(i=>{const cx=((i*170+f*(4+(i%3)))%2200)-200;return <div key={i} style={{position:'absolute',left:cx,bottom:430+(i%3)*90,width:130,height:55,background:`hsl(${i*47%360} 80% 55%)`,borderRadius:18}}><div style={{width:60,height:35,background:'#111827',borderRadius:10,margin:'-28px auto 0'}}/></div>})}
<svg width="200" height="340" style={{position:'absolute',left:x,bottom:640}}><circle cx="100" cy="45" r="38" fill="#fff" stroke="#111" strokeWidth="9"/><line x1="100" y1="85" x2="100" y2="200" stroke="#111" strokeWidth="11"/><line x1="100" y1="120" x2={60+Math.sin(f/6)*35} y2="185" stroke="#111" strokeWidth="10"/><line x1="100" y1="120" x2={140-Math.sin(f/6)*35} y2="185" stroke="#111" strokeWidth="10"/><line x1="100" y1="200" x2={65+Math.sin(f/5)*40} y2="320" stroke="#111" strokeWidth="11"/><line x1="100" y1="200" x2={135-Math.sin(f/5)*40} y2="320" stroke="#111" strokeWidth="11"/></svg>
</div>
<div style={{position:'absolute',bottom:180,width:'100%',textAlign:'center',fontSize:64,fontWeight:900,color:'#fff',textShadow:'0 4px 12px #000',fontFamily:'sans-serif'}}>{f<150?'STUCK... WHY?':f<300?'ONE TAP BRAKE':'THE WAVE GROWS'}</div>
</AbsoluteFill>};
export const RemotionRoot=()=><Composition id="SpeedCameraFull" component={Scene} durationInFrames={450} fps={30} width={1080} height={1920}/>;
