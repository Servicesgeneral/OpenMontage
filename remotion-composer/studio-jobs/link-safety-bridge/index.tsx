import React from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';

type Props = {sceneFrames: number[]};
const Film:React.FC<Props>=({sceneFrames})=>{
 const f=useCurrentFrame(), {fps}=useVideoConfig(), second=f>=sceneFrames[0], t=second?f-sceneFrames[0]:f;
 const appear=spring({frame:t,fps,config:{damping:19,stiffness:95}});
 const x=interpolate(t,[0,55,100],[170,0,0],{extrapolateRight:'clamp'});
 const scan=(f*4)%430;
 const checked=second&&t>35;
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 42%,#165451,#0A202C 55%,#07151E)',fontFamily:'Amiri, Noto Sans Arabic, serif',color:'#F4FBF7',direction:'rtl',overflow:'hidden'}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}>
 <defs><linearGradient id="g"><stop stopColor="#152F3D"/><stop offset="1" stopColor="#071D29"/></linearGradient></defs>
 {Array.from({length:16},(_,i)=><circle key={i} cx={540} cy={940} r={120+i*43+(f%80)*.5} stroke="#5ED9B9" strokeWidth="1.5" opacity={.05} fill="none"/>)}
 <rect x="345" y={548+Math.sin(f/25)*12} width="390" height="710" rx="65" fill="url(#g)" stroke="#88D6CB" strokeWidth="5"/>
 <g transform={'translate('+x+' '+(Math.sin(f/25)*12)+')'}>
 <rect x="310" y="720" width="460" height="225" rx="30" fill="#EAF9F3" />
 <text x="540" y="772" textAnchor="middle" fontFamily="Arial" fontSize="26" fill="#12473E" direction="ltr">example.invalid</text>
 <rect x="350" y="803" width="380" height="86" rx="17" fill={checked?'#13785D':'#E4B552'}/>
 <text x="540" y="857" textAnchor="middle" fontFamily="Amiri,serif" fontSize="38" fontWeight="bold" fill={checked?'white':'#182A31'}>{checked?'تحقق أولاً':'رابط مجهول'}</text></g>
 {second&&<g><path d={'M330 '+(790+scan*.35)+'H750'} stroke="#64F8C6" strokeWidth="4" opacity=".8"/><circle cx="540" cy="1090" r={62+Math.sin(t/12)*4} fill="#0E3F39" stroke="#5DE0B2" strokeWidth="5"/><path d="M510 1090L532 1111L573 1066" stroke="#5DE0B2" strokeWidth="13" fill="none" strokeLinecap="round"/></g>}
 {!second&&<g transform={'translate('+(820-100*appear)+' '+(990-80*appear)+')'}><path d="M0 0L-60 135L-82 83L-134 60Z" fill="#FFF1C0" stroke="#E0AB48" strokeWidth="4"/></g>}
 </svg>
 <div style={{position:'absolute',top:105,left:80,right:80,textAlign:'center',fontFamily:'Arial',fontSize:34,letterSpacing:5,color:'#83D9C4',direction:'ltr'}}>MADARIVO</div>
 <div style={{position:'absolute',top:235,left:80,right:80,textAlign:'center',fontWeight:700,fontSize:90,lineHeight:1.28,opacity:appear,transform:'translateY('+((1-appear)*40)+'px)'}}>{second?'تحقّق قبل النقر':'لحظة واحدة\nقد تحمي حسابك'}</div>
 <div style={{position:'absolute',top:1370,left:90,right:90,textAlign:'center',fontSize:53,lineHeight:1.5,opacity:appear}}>{second?'افتح الموقع الرسمي بنفسك':'لا تتبع رابطاً مجهول المصدر'}</div>
 <div style={{position:'absolute',bottom:140,left:90,right:90,height:8,background:'#315853',borderRadius:7,direction:'ltr'}}><div style={{width:(f/Math.max(1,sceneFrames.reduce((a,b)=>a+b,0)-1)*100)+'%',height:'100%',background:'#75E0C4',borderRadius:7}}/></div>
 </AbsoluteFill>
};
const Root:React.FC=()=> <Composition id="LinkSafetyBridge" component={Film} width={1080} height={1920} fps={30} durationInFrames={300} defaultProps={{sceneFrames:[150,150]}} calculateMetadata={({props})=>({durationInFrames:props.sceneFrames.reduce((a,b)=>a+b,0)})}/>;
registerRoot(Root);
