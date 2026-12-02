import React from 'react';
import {Composition, getInputProps, registerRoot, useCurrentFrame, interpolate, Easing} from 'remotion';

const plum='#75418c', ink='#292329', muted='#766d75', cream='#fffaf6', light='#e9dbee';
const box=(x,y,w,h,r,fill)=> <rect x={x} y={y} width={w} height={h} rx={r} fill={fill}/>;
const type=(x,y,s,size=17,weight=500,color=ink)=><text x={x} y={y} fill={color} fontSize={size} fontWeight={weight}>{getInputProps().labels?.[s] ?? s}</text>;
const path=(d,c,w=3)=> <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"/>;
const dot=(x,y,r,c)=><circle cx={x} cy={y} r={r} fill={c}/>;
const ease=(f,a,b)=>interpolate(f,[a,b],[0,1],{easing:Easing.bezier(.24,.78,.28,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'});
function Scene({background,children}){return <svg width="600" height="680" viewBox="0 0 600 680" style={{fontFamily:'Arial, sans-serif'}}><defs><filter id="shadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#39213c" floodOpacity=".12"/></filter></defs>{box(0,0,600,680,0,background)}{children}</svg>}
function Dish({id,x,y,k=1}){
 if(getInputProps().labels) return <g transform={`translate(${x} ${y}) scale(${k})`}><circle cx="26" cy="20" r="12" stroke={plum} strokeWidth="3" fill="none"/>{path("m35 29 10 10",plum)}</g>;
 const art=[
 <>{box(5,27,58,21,9,'#bd6937')}{path('M7 31q7-9 14-3t13 0t13 0t13 0','#609356',6)}{box(6,23,56,5,2,'#e7b145')}<path d="M5 23Q12 -9 44 4Q58 9 62 23Z" fill="#efa75b"/>{path('M19 12l4 -2m9 2 4 1m9 2 3 1','#fff0c2',2)}</>,
 <>{[0,1,2].map(i=><g key={i} transform={`translate(${9+i*14},${i%2*4}) rotate(10)`}>{box(0,0,8,37,3,'#eab451')}{box(6,8,7,34,3,'#ffcf75')}</g>)}<path d="M4 24Q30 36 60 24L53 53H12Z" fill="#ad6173"/></>,
 <><ellipse cx="33" cy="28" rx="32" ry="23" fill="#dfc4a0"/><ellipse cx="33" cy="25" rx="27" ry="18" fill="#58834b"/>{[[19,22],[35,28],[46,19]].map(([a,b])=><g key={a}>{dot(a,b,6,'#d56949')}{path(`M${a-4} ${b+9}q5-4 9-2`,'#b9c97d',4)}</g>)}</>];
 return <g transform={`translate(${x} ${y}) scale(${k})`}>{art[id%3]}</g>;
}
function Discovery(){const f=useCurrentFrame(), q=getInputProps().labels?.query ?? 'Lunch near me', highlight=ease(f,118,174), reset=ease(f,314,379);
 return <Scene background="#f2eaf4"><g opacity={1-reset}>{[0,1,2].map((i)=>{const a=ease(f,32+i*7,65+i*7);return <g key={i} opacity={a*.85} transform={`translate(0,${(1-a)*20})`}>{box(79,244+i*69,442,59,14,'#fcf8fa')}{dot(111,273+i*69,13,light)}{box(137,263+i*69,148-i*22,7,4,'#e1d8df')}{box(137,278+i*69,89,5,3,'#eee7e9')}</g>})}
 <g opacity={highlight} transform={`translate(0,${(1-highlight)*52})`} filter="url(#shadow)">{box(61,240,478,90,18,cream)}{box(72,249,72,72,12,light)}<Dish id={0} x={79} y={262} k={.9}/>{type(160,279,'Your restaurant',24,700)}{type(160,305,'Lunch menu  ·  Open now',17,500,muted)}{path('M491 285l8 8 14-18',plum,4)}</g></g>
 <g filter="url(#shadow)">{box(59,160,482,65,32,'white')}{dot(93,191,10,'none')}<circle cx="93" cy="189" r="9" stroke={plum} strokeWidth="3" fill="none"/>{path('m100 196 8 8',plum)}{type(124,201,q.slice(0,Math.floor(ease(f,64,112)*q.length*(1-reset))),24,600)}</g></Scene>}
const menu=[['House burger','$14.50'],['Crispy fries','$5.00'],['Garden bowl','$12.00']];
function Order(){const f=useCurrentFrame(), beats=[30,96,208,298,395,504], count=1+beats.filter(b=>b<=f).length;
 return <Scene background="#f8f1eb">{menu.map(([name,price],i)=>{const lift=ease(f,66+i*22,106+i*22),active=f>beats[i]&&f<510;return <g key={name} transform={`translate(0,${(1-lift)*18})`}><g filter="url(#shadow)">{box(72,170+i*91,456,83,16,cream)}</g>{box(80,177+i*91,69,69,12,'#f5e5d6')}<Dish id={i} x={86} y={188+i*91} k={.88}/>{type(163,199+i*91,name,20,650)}{box(163,209+i*91,127,5,3,'#eae3df')}{type(163,239+i*91,price,16,500,muted)}{box(476,207+i*91,37,33,12,active?plum:light)}{type(486,230+i*91,active?'✓':'+',20,650,active?'white':plum)}</g>})}
 {box(65,461,470,66,33,'#492755')}{path('M88 482h6l5 18h22l5-13H97','white',3)}{type(150,502,'Your direct order',20,600,'white')}{dot(495,494,17,plum)}{type(489,501,String(count),19,700,'white')}</Scene>}
function Follow(){const f=useCurrentFrame();return <Scene background="#442b4c"><g>{box(95,100,410,480,30,'#fbf7fc')}{type(126,159,'Guest follow-up',30,700)}{type(126,192,'After their first visit',18,500,muted)}{path('M150 245V471','#decde3',3)}
 {['Dinner for two','Send a personal invite','Return table booked'].map((s,i)=>{const a=ease(f,12+i*37,32+i*37);return <g key={s} opacity={.26+.74*a} transform={`translate(0,${10*(1-a)})`}>{box(120,227+i*93,360,71,15,i===2?'#ebdcef':'white')}{dot(151,262+i*93,16,i===2?plum:light)}{type(145,268+i*93,i===2?'✓':String(i+1),16,650,i===2?'white':plum)}{type(180,270+i*93,s,19,600)}</g>})}{type(130,544,'BMON  /  Guest activity',14,600,muted)}</g></Scene>}
function Rewards(){return <Scene background="#62406e"><g transform="rotate(8 325 360)" filter="url(#shadow)">{box(170,65,298,600,39,'#302933')}{box(179,74,280,582,32,cream)}{box(273,86,88,17,9,'#302933')}{type(203,157,'Your rewards',26,700)}{box(198,183,240,145,20,'#ebdcef')}<Dish id={0} x={264} y={203} k={1.6}/>{type(220,373,'Next lunch reward',22,650)}{type(220,407,'300 of 400 points',17,500,muted)}{box(214,430,206,9,5,light)}{box(214,430,155,9,5,plum)}{type(215,501,'Earn on direct orders',17,600)}{box(205,546,226,48,18,plum)}{type(249,577,'View rewards',21,600,'white')}</g></Scene>}
function Root(){return <>{[['Discovery',Discovery,380,60],['Order',Order,578,60],['Follow',Follow,149,24],['Rewards',Rewards,1,30]].map(([id,component,durationInFrames,fps])=><Composition key={id} {...{id,component,durationInFrames,fps}} width={600} height={680}/>)}</>}
registerRoot(Root);
