import React from "react";
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, interpolate, Easing} from "remotion";

const defaultScenes=[
 {tag:"01 / التنبيه",title:"رابط واحد قد\nيعرّض حسابك للخطر",sub:"لا تضغط قبل أن تتحقق",accent:"#F9C66A",kind:"alert"},
 {tag:"02 / التحقق",title:"افحص عنوان الموقع",sub:"انتبه للأحرف الزائدة والنطاقات المشابهة",accent:"#36D9B0",kind:"search"},
 {tag:"03 / الحماية",title:"لا تشارك رمز التحقق",sub:"لا تدخل كلمة المرور من رابط مجهول",accent:"#F9C66A",kind:"lock"},
 {tag:"04 / القرار",title:"افتح التطبيق الرسمي",sub:"وتحقق من الرسالة قبل اتخاذ أي إجراء",accent:"#36D9B0",kind:"shield"}
];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const IconArt:React.FC<{kind:string;accent:string;frame:number}>=({kind,accent,frame})=>{
 const pulse=1+Math.sin(frame*.07)*.045;
 const scan=interpolate(frame%90,[0,89],[-112,112]);
 return <svg width="720" height="680" viewBox="0 0 720 680" style={{overflow:"visible"}}>
 <defs><linearGradient id="panel" x2="1" y2="1"><stop stopColor="#173F49"/><stop offset="1" stopColor="#10232F"/></linearGradient></defs>
 {[0,1,2].map(i=><circle key={i} cx="360" cy="340" r={230+i*37+Math.sin(frame*.035+i)*9} fill="none" stroke={accent} strokeWidth="2" opacity={.18-i*.045} strokeDasharray={i===1?"7 17":undefined}/>)}
 <g transform={"translate(360 340) scale("+pulse+") translate(-360 -340)"}>
 {kind==="alert"||kind==="search"?<>
 <rect x="106" y="154" width="508" height="360" rx="40" fill="url(#panel)" stroke={accent} strokeWidth="4"/>
 <path d="M106 224H614" stroke={accent} strokeWidth="2" opacity=".6"/>
 {[0,1,2].map(i=><circle key={i} cx={144+i*28} cy="190" r="7" fill={accent} opacity={.9-i*.2}/>)}
 <rect x="155" y="261" width="410" height="65" rx="14" fill="#081B26" stroke="#527C83"/>
 <text x="360" y="303" textAnchor="middle" fontSize="25" fontFamily="monospace" fill="#E3F4F1">{kind==="alert"?"example.invalid":"example.com"}</text>
 {kind==="alert"?<g transform="translate(360 405)"><path d="M0 -60 L72 62 H-72 Z" fill={accent} stroke="#FFE8A5" strokeWidth="3" strokeLinejoin="round"/><path d="M0 -22V19" stroke="#142632" strokeWidth="10" strokeLinecap="round"/><circle cy="40" r="6" fill="#142632"/></g>:<g transform={"translate("+(360+scan*.58)+" 397)"}><circle r="62" fill="#0D2C33" stroke={accent} strokeWidth="10"/><path d="M45 45L91 91" stroke={accent} strokeWidth="16" strokeLinecap="round"/><path d="M-28 0L-5 22L34 -24" stroke={accent} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>}
 </>:kind==="lock"?<>
 <rect x="215" y="306" width="290" height="210" rx="38" fill="url(#panel)" stroke={accent} strokeWidth="6"/>
 <path d="M267 306V256a93 93 0 01186 0v50" fill="none" stroke={accent} strokeWidth="20" strokeLinecap="round"/>
 <circle cx="360" cy="385" r="23" fill={accent}/><rect x="350" y="392" width="20" height="58" rx="9" fill={accent}/>
 {[0,1,2,3].map(i=><circle key={i} cx={280+i*53} cy="575" r="10" fill={accent} opacity={.25+.7*(.5+.5*Math.sin(frame*.10-i))}/>)}
 </>:<>
 <path d="M360 119L557 195V350C557 470 457 548 360 589C263 548 163 470 163 350V195Z" fill="url(#panel)" stroke={accent} strokeWidth="7"/>
 <path d="M268 345L331 408L459 267" fill="none" stroke={accent} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="280" strokeDashoffset={interpolate(frame,[0,32],[280,0],clamp)}/>
 </>}
 </g></svg>
};
type Scene = typeof defaultScenes[number];
const Reel:React.FC<{scenes:Scene[]}>=({scenes})=>{
 const f=useCurrentFrame(), idx=Math.min(3,Math.floor(f/150)), t=f-idx*150, s=scenes[idx];
 const enter=interpolate(t,[0,18],[0,1],{...clamp,easing:Easing.out(Easing.cubic)});
 const leave=interpolate(t,[136,149],[1,0],clamp);
 const fade=Math.min(enter,leave);
 return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 40%, #17464C 0%, #0B2632 45%, #071822 100%)",color:"#F5FBFA",fontFamily:"Amiri, Noto Sans Arabic, serif",direction:"rtl",overflow:"hidden"}}>
 <svg width="1080" height="1920" style={{position:"absolute",inset:0}}>
 {Array.from({length:35},(_,i)=><circle key={i} cx={(i*137+f*.35)%1080} cy={(i*211-f*.65+1920)%1920} r={2+i%4} fill="#64D5C1" opacity={.08+(i%5)*.03}/>)}
 <path d="M60 170H1020M60 1730H1020" stroke="#75B7AE" opacity=".25" strokeWidth="2"/>
 </svg>
 <div style={{position:"absolute",inset:36,border:"2px solid #D0A65E",borderRadius:32,opacity:.65}}/>
 <div style={{position:"absolute",top:102,left:90,right:90,display:"flex",justifyContent:"space-between",alignItems:"center",direction:"ltr",fontFamily:"Arial"}}>
 <span style={{fontSize:34,fontWeight:700,color:"#70DFCA",letterSpacing:3}}>MADARIVO</span><span style={{fontSize:23,color:"#DDEDEB",letterSpacing:2}}>DIGITAL SAFETY</span></div>
 <div style={{position:"absolute",top:220,left:85,right:85,textAlign:"center",opacity:fade,transform:"translateY("+((1-enter)*32)+"px)"}}>
 <div style={{fontSize:36,color:s.accent,fontWeight:700}}>{s.tag}</div>
 <div style={{whiteSpace:"pre-line",fontWeight:700,fontSize:86,lineHeight:1.25,marginTop:20}}>{s.title}</div>
 </div>
 <div style={{position:"absolute",top:575,left:180,opacity:fade,transform:"translateY("+Math.sin(f*.04)*12+"px)"}}><IconArt kind={s.kind} accent={s.accent} frame={t}/></div>
 <div style={{position:"absolute",top:1315,left:100,right:100,opacity:fade,textAlign:"center",fontSize:52,lineHeight:1.5,fontWeight:700}}>{s.sub}</div>
 <div style={{position:"absolute",bottom:230,left:100,right:100,display:"flex",direction:"ltr",gap:12}}>
 {scenes.map((_,i)=><div key={i} style={{flex:1,height:8,background:"#284A52",borderRadius:5,overflow:"hidden"}}><div style={{height:"100%",width:(i<idx?100:i===idx?t/149*100:0)+"%",background:s.accent}}/></div>)}
 </div>
 <div style={{position:"absolute",bottom:130,left:0,right:0,textAlign:"center",fontFamily:"Arial",fontSize:38,color:"#B3DAD5",direction:"ltr"}}>madarivo.com</div>
 </AbsoluteFill>
};
const Root:React.FC=()=> <Composition id="MadarivoArabicReel" component={Reel} width={1080} height={1920} fps={30} durationInFrames={600} defaultProps={{scenes:defaultScenes}}/>;
registerRoot(Root);
