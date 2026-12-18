   import React from "react";
   import {Composition,useCurrentFrame,interpolate,AbsoluteFill} from 'remotion';

   const Scene = () => {
     const f = useCurrentFrame();
     const tx = interpolate(f, [0, 150, 300, 450], [-100, 0, 0, 100]);
     const sz = interpolate(f, [0, 450], [1, 1.5]);
     
     const charX = interpolate(f,[0,450],[250,800]);
     const swing = Math.sin(f/5)*18;
     return (
       <AbsoluteFill style={{background:'#87CEEB',overflow:'hidden'}}>
         <svg width="1080" height="1920" viewBox="0 0 1080 1920">
           <g transform={`translate(${540-tx} 960) scale(${sz}) translate(-540 -960)`}>
             {/* Sky */}
             <rect x="0" y="0" width="1080" height="400" fill="#87CEEB" />
             {/* Sun */}
             <circle cx="180" cy="120" r="50" fill="#FFD700" />
             {/* Clouds */}
             <ellipse cx="400" cy="80" rx="80" ry="35" fill="rgba(255,255,255,0.35)" />
             <ellipse cx="800" cy="60" rx="60" ry="30" fill="rgba(255,255,255,0.35)" />
             {/* Buildings with windows and doors */}
             <g fill="#5D4037">
               <rect x="50" y="400" width="200" height="300" />
               <rect x="50" y="400" width="200" height="300">
                 <rect x="70" y="470" width="30" height="50" fill="#795548" /> {/* door */}
                 <rect x="90" y="430" width="20" height="20" fill="#795548" /> {/* window */}
                 <rect x="120" y="430" width="20" height="20" fill="#795548" />
               </rect>
               {/* ... more buildings simplified */}
               <rect x="300" y="420" width="180" height="280" />
               <rect x="530" y="400" width="160" height="320" />
               <rect x="740" y="410" width="140" height="290" />
             </g>
             {/* Shop signs: BAKERY HARDWARE TEA STALL */}
             <g fill="#FFF" fontFamily="sans-serif" fontSize="16" textAnchor="middle" dominantBaseline="middle">
               <text x="150" y="560">BAKERY</text>
               <text x="430" y="560">HARDWARE</text>
               <text x="670" y="560">TEA STALL</text>
             </g>
             {/* Striped awnings */}
             <g fill="#FF5722" stroke="#000" strokeWidth="1">
               <rect x="20" y="720" width="140" height="50" />
               <rect x="180" y="730" width="120" height="40" />
               <rect x="330" y="720" width="150" height="50" />
               <rect x="500" y="730" width="130" height="40" />
               <rect x="660" y="720" width="160" height="50" />
               <rect x="820" y="730" width="140" height="40" />
               <rect x="970" y="720" width="110" height="50" />
             </g>
             {/* Cars with wheels, windows, headlights, red brake lights */}
             <g fill="#212121">
               <circle cx="40" cy="950" r="35" />
               <rect x="10" y="900" width="70" height="110" />
               <rect x="10" y="900" width="70" height="25" fill="#FFF" />
               <circle cx="280" cy="960" r="35" />
               <rect x="250" y="910" width="70" height="110" />
               <rect x="250" y="910" width="70" height="25" fill="#FFF" />
               {f >= 150 && f <= 300 && <circle cx="280" cy="960" r="12" fill="red" />}
               <circle cx="550" cy="955" r="35" />
               <rect x="520" y="905" width="70" height="110" />
               <rect x="520" y="905" width="70" height="25" fill="#FFF" />
             </g>
             {/* Trees */}
             <g fill="#2E7D32">
               <circle cx="100" cy="1100" r="30" /><polygon points="80,1030 120,1030 100,1100" />
               <circle cx="450" cy="1100" r="30" /><polygon points="430,1030 470,1030 450,1100" />
               <circle cx="800" cy="1100" r="30" /><polygon points="780,1030 820,1030 800,1100" />
             </g>
             {/* Bench */}
             <g fill="#8D6E63"><rect x="200" y="1300" width="180" height="30" /><rect x="200" y="1270" width="180" height="10" /></g>
             {/* Lamp */}
             <g fill="#F57F17"><circle cx="700" cy="1050" r="15" /><line x1="700" y1="1020" x2="700" y2="950" stroke="#000" strokeWidth="4" /><circle cx="700" cy="950" r="20" fill="#FFF" /></g>
             {/* Sidewalk & road */}
             <rect x="0" y="800" width="1080" height="100" fill="#E0E0E0" />
             <rect x="0" y="900" width="1080" height="120" fill="#263238" />
             {/* Zebra crossing */}
             <g stroke="#000" strokeWidth="4"><line x1="100" y1="960" x2="980" y2="960" /><line x1="100" y1="980" x2="980" y2="980" /></g>
             <rect x="0" y="1020" width="1080" height="900" fill="#FDE68A" />
             {/* Stick character: white head, orange jacket, walking arms/legs, holding phone */}
             <g fill="#FFF" transform={`translate(${charX} 1280) scale(3.2)`}>
               <circle cx="0" cy="0" r="38" stroke="#000" strokeWidth="3" />
               <circle cx="-18" cy="-12" r="6" fill="#000" />
               <circle cx="18" cy="-12" r="6" fill="#000" />
               <line x1="-24" y1="-24" x2="-8" y2="-20" stroke="#000" strokeWidth="3" /><line x1="8" y1="-20" x2="24" y2="-24" stroke="#000" strokeWidth="3" />
               
               <path d={f < 150 ? "M-16,12 Q0,26 16,12" : f < 300 ? "M-10,20 Q0,6 10,20" : "M-16,12 Q0,26 16,12"} stroke="#000" strokeWidth="3" fill="none" />
               <rect x="-50" y="20" width="100" height="60" fill="#FF9800" opacity="0.9" />
               <line x1="0" y1="40" x2="15" y2="80" stroke="#000" strokeWidth="4" />
               <line x1="0" y1="40" x2="-15" y2="80" stroke="#000" strokeWidth="4" />
               <line x1="0" y1="-20" x2="30" y2="10" stroke="#000" strokeWidth="4" />
               <line x1="0" y1="-20" x2="-30" y2="10" stroke="#000" strokeWidth="4" />
             </g>
             {/* Holding phone */}
             <g fill="#607D8B" transform={`translate(${charX+95} 1330) scale(1.6)`}>
               <rect x="20" y="-15" width="40" height="20" rx="2" />
               <rect x="10" y="-25" width="60" height="5" />
             </g>
           </g>
         </svg>
         {/* Captions */}
         <div style={{position:'absolute',bottom:120,width:'100%',textAlign:'center',fontSize:64,fontWeight:900,color:'#fff',textShadow:'0 4px 14px #000',fontFamily:'sans-serif'}}>{f<150?'A NORMAL MORNING':f<300?'ONE TAP ON THE BRAKE':'THE WHOLE STREET STOPS'}</div>
       </AbsoluteFill>
     );
   }
   export const RemotionRoot = () => <Composition id="SpeedCameraFull" component={Scene} durationInFrames={450} fps={30} width={1080} height={1920}/>;
   