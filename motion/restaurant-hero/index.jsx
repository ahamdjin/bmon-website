import React from 'react';
import {AbsoluteFill, Composition, Easing, interpolate, registerRoot, useCurrentFrame, useVideoConfig} from 'remotion';

const ink = '#26192c', purple = '#853fa6', page = '#f8f5fa', dim = '#766d79';
const drawText = (x,y,copy,size,weight=500,color=ink) => <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color}>{copy}</text>;
const panel = (y,height,fill='white') => <rect x="16" y={y} width="358" height={height} rx="24" fill={fill}/>;
const earthwork = {
  'Your restaurant': 'Your earthwork company',
  'Menu in search': 'Grading services',
  'Oak Street Kitchen': 'Oak Street Grading',
  'Fig & Rye': 'Ridge Earthworks',
  'The Corner Table': 'Corner Excavation',
  'Where guests get stuck': 'Where builders get stuck',
  'Menu is hard to find': 'Service area is missing',
  'Link your menu from your listing.': 'List the towns your crew covers.',
  'Hours differ online': 'Past work is hard to find',
  'Match the hours on your website.': 'Show a recent grading project.',
  'No direct booking link': 'No link to request a bid',
  'Give guests one way to reserve.': 'Give builders a way to send plans.',
  'Illustrative restaurant audit': 'Illustrative earthwork audit',
};
function Report({labels}) {
  const text = (x,y,copy,...style) => drawText(x,y,labels[copy] ?? copy,...style);
  return <svg width="390" height="1545" viewBox="0 0 390 1545" style={{display:'block',fontFamily:'Arial, sans-serif'}}>
    <defs><linearGradient id="lavender" x2="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#f0e4f6"/></linearGradient></defs>
    {text(28,117,'Your restaurant',24,700)}{text(28,146,'BMON visibility audit',16,500,dim)}
    {panel(171,390,'url(#lavender)')}
    <path d="M128 326 A80 80 0 1 1 262 326" fill="none" stroke="#e4dce9" strokeWidth="12" strokeLinecap="round"/>
    <path d="M128 326 A80 80 0 1 1 262 326" pathLength="100" fill="none" stroke={purple} strokeDasharray="42 100" strokeWidth="12" strokeLinecap="round"/>
    {text(164,301,'42',54,700)}{text(174,329,'/ 100',15,400,dim)}
    {text(123,376,'Search visibility',21,600)}
    {['AI recommendations','Menu in search','Local listings'].map((s,i)=><g key={s}><circle cx="48" cy={425+i*49} r="10" fill="#dfc8eb"/><circle cx="48" cy={425+i*49} r="5" fill={purple}/>{text(72,431+i*49,s,17,600)}{text(290,431+i*49,['Low','Fair','Fair'][i],15,500,purple)}</g>)}
    {panel(577,313)}{text(36,617,'Who shows up nearby?',23,700)}
    {['Oak Street Kitchen','Fig & Rye','The Corner Table','Your restaurant'].map((s,i)=><g key={s}><rect x="31" y={644+i*55} width="328" height="46" rx="10" fill={i===3?'#efe5f3':'#faf8fa'}/>{text(42,673+i*55,['01','02','03','08'][i],14,600,dim)}{text(84,673+i*55,s,17,600)}</g>)}
    {panel(906,455)}{text(36,950,'Where guests get stuck',23,700)}
    {[['Menu is hard to find','Link your menu from your listing.'],['Hours differ online','Match the hours on your website.'],['No direct booking link','Give guests one way to reserve.']].map(([a,b],i)=><g key={a}><rect x="31" y={980+i*89} width="328" height="75" rx="12" fill="#f7f2f8"/>{text(47,1009+i*89,a,19,650)}{text(47,1034+i*89,b,15,400,dim)}</g>)}
    <rect x="31" y="1264" width="328" height="56" rx="13" fill={ink}/>{text(99,1300,'Your next steps',22,650,'white')}
    {text(94,1408,'Illustrative restaurant audit',16,400,dim)}
  </svg>;
}
function RestaurantAudit({labels = {}}) {
  const frame=useCurrentFrame(), {fps}=useVideoConfig(), t=frame/fps;
  const tween=(start,end,from,to)=>interpolate(t,[start,end],[from,to],{easing:Easing.inOut(Easing.cubic),extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  // Saved Owner Webflow action a-64: two scrolls, hold, fade to mark, reset and reveal.
  const resetAt = 14.2;
  const position=t<resetAt?tween(1.4,3.9,0,.33)+tween(7.1,9.7,0,.21):0;
  const opacity=t<resetAt?1-tween(13.2,resetAt,0,1):tween(14.8,15.8,0,1);
  return <AbsoluteFill style={{backgroundColor:page,overflow:'hidden'}}>
    <div style={{opacity,transform:'translateY('+(-1545*position)+'px)'}}><Report labels={labels}/></div>
    <AbsoluteFill style={{alignItems:'center',justifyContent:'center',opacity:1-opacity,font:'bold 48px Arial',color:purple}}>bmon.ai</AbsoluteFill>
  </AbsoluteFill>;
}
const settings = {component:RestaurantAudit, width:390, height:800, fps:30, durationInFrames:480};
registerRoot(()=> <>
  <Composition id="RestaurantAudit" {...settings}/>
  <Composition id="EarthworkAudit" {...settings} defaultProps={{labels:earthwork}}/>
</>);
