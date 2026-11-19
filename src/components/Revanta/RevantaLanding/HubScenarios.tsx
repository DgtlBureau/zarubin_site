'use client';

import { useEffect, useRef, useState } from 'react';
import { Reveal } from '../ui/Reveal';
import { RevantaContainer, RevantaSection } from '../ui/layout';

type Keyframe = [number, number, number, number];
const tracks: Record<string, Keyframe[]> = {"loyalty":[[0.0,0.5,0.45,1.0],[0.1,0.5,0.52,1.12],[0.2,0.55,0.61,1.22],[0.3,0.61,0.69,1.22],[0.4,0.61,0.7,1.37],[0.5,0.56,0.68,1.34],[0.6,0.54,0.68,1.45],[0.7,0.53,0.7,1.37],[0.8,0.56,0.73,1.37],[0.9,0.6,0.75,1.2],[1.0,0.5,0.45,1.0]],"achievements-v2":[[0.0,0.5,0.45,1.0],[0.1,0.51,0.41,1.0],[0.2,0.55,0.38,1.14],[0.3,0.57,0.38,1.0],[0.4,0.43,0.51,1.0],[0.5,0.39,0.55,1.0],[0.6,0.53,0.54,1.0],[0.7,0.6,0.47,1.16],[0.8,0.62,0.47,1.36],[0.9,0.53,0.46,1.29],[1.0,0.5,0.45,1.0]],"promo-v2-cut":[[0.0,0.5,0.45,1.0],[0.1,0.44,0.53,1.4],[0.2,0.44,0.56,1.41],[0.3,0.43,0.61,1.18],[0.4,0.37,0.65,1.13],[0.5,0.28,0.7,1.18],[0.6,0.26,0.66,1.28],[0.7,0.35,0.58,1.23],[0.8,0.44,0.49,1.0],[0.9,0.5,0.45,1.0],[1.0,0.5,0.45,1.0]],"referral":[[0.0,0.5,0.45,1.0],[0.1,0.46,0.55,1.37],[0.2,0.41,0.61,1.28],[0.3,0.34,0.63,1.27],[0.4,0.32,0.64,1.21],[0.5,0.32,0.65,1.28],[0.6,0.35,0.66,1.38],[0.7,0.35,0.66,1.37],[0.8,0.4,0.59,1.11],[0.9,0.45,0.52,1.0],[1.0,0.5,0.45,1.0]]};
const entries = [
  {tag:'Loyalty', title:'A loyalty program built around your club', text:'Set the rules for how fans earn and use points, and give them reasons to stay engaged throughout the season.', video:'loyalty', features:['Loyalty tiers and accrual rates','Points validity and season dates','Conditions for moving between tiers','Accrual timing for tickets and merchandise']},
  {tag:'Achievements', title:'Turn fan activity into achievements', text:'Recognize the moments that matter to your club, from attending games to purchasing tickets and merchandise.', video:'achievements-v2', features:['Custom achievements and descriptions','Conditions based on fan activity','Points and leaderboard experience','Availability by loyalty tier']},
  {tag:'Promotions', title:'Promo codes for every occasion', text:'Create flexible offers for ticket buyers and merchandise customers, and organize them into campaigns.', video:'promo-v2-cut', features:['Single-use and reusable codes','Discounts for tickets and merchandise','Eligible matches, categories or products','Usage limits and promo sets']},
  {tag:'Referrals', title:'Grow your community through fans', text:'Let supporters invite friends and set the conditions for awarding points to both participants.', video:'referral', features:['Points for the fan and their friend','Inviter points by loyalty tier','Activation conditions and invitation limits','Invitation history and status tracking']},
];

function HubVideo({name,title}:{name:string;title:string}) {
  const ref=useRef<HTMLVideoElement>(null);
  const frame=useRef<HTMLDivElement>(null);
  const userPaused=useRef(false);
  const [paused,setPaused]=useState(true);
  useEffect(()=>{
    const video=ref.current, root=frame.current;
    if(!video || !root)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting && !reduced && !userPaused.current) video.play().catch(()=>{});
      else if(!entry.isIntersecting)video.pause();
    },{threshold:.1});
    observer.observe(root);
    const camera={x:.5,y:.45,s:1};let prev=performance.now(),raf=0;
    const tick=(now:number)=>{
      const dt=Math.min(.05,(now-prev)/1000);prev=now;
      if(!reduced && video.duration && !video.paused){
        const progress=video.currentTime/video.duration;let z=tracks[name][0];
        for(const next of tracks[name]){if(next[0]<=progress)z=next;else break}
        const smooth=1-Math.exp(-dt/.45);camera.x+=(z[1]-camera.x)*smooth;camera.y+=(z[2]-camera.y)*smooth;camera.s+=(z[3]-camera.s)*smooth;
        const win=1/camera.s,max=1-win,left=Math.min(Math.max(camera.x-win/2,0),max),top=Math.min(Math.max(camera.y-win/2,0),max);
        video.style.transform=`translate(${-camera.s*left*100}%, ${-camera.s*top*100}%) scale(${camera.s})`;
      }
      raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
    return()=>{observer.disconnect();cancelAnimationFrame(raf)};
  },[name]);
  return <div className='preview-video-frame'><div className='preview-media' ref={frame}>
    <video ref={ref} muted loop playsInline preload='metadata' onPlay={()=>setPaused(false)} onPause={()=>setPaused(true)} aria-label={`${title} video`} poster={`/assets/videos/revanta-hub/${name}.png`}>
      <source src={`/assets/videos/revanta-hub/${name}.mp4`} type='video/mp4'/>
    </video>
    <button className='preview-video-toggle' type='button' aria-label={`${paused?'Play':'Pause'} ${title} video`} onClick={()=>{const v=ref.current;if(!v)return;if(v.paused){userPaused.current=false;v.play().catch(()=>{})}else{userPaused.current=true;v.pause()}}}>{paused?'▶':'Ⅱ'}</button>
  </div></div>;
}
export function HubScenarios(){
 return <RevantaSection id='how-it-works' className='preview-scenarios scroll-mt-[100px] desktop:py-[80px]'><RevantaContainer>
  <Reveal><span className='font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-revanta-ink/40'>Scenarios</span><h2 className='mt-[14px] font-inter text-[31px] font-light leading-[1.1] tablet:text-[40px] desktop:text-[49px]'>How it works in the admin panel</h2></Reveal>
  <div className='preview-videos'>{entries.map((s,index)=><Reveal key={s.video}><article className={`preview-video-card ${index % 2 ? 'is-reverse' : ''}`} >
   <HubVideo name={s.video} title={s.title}/><div className='preview-video-copy'><span>{s.tag}</span><h3>{s.title}</h3><p>{s.text}</p><ul className='preview-steps'>{s.features.map(feature=><li key={feature}><span className='preview-step-mark' aria-hidden='true'><svg viewBox='0 0 20 20'><path d='m5.5 10 3 3 6-6'/></svg></span><span>{feature}</span></li>)}</ul></div>
  </article></Reveal>)}</div>
 </RevantaContainer></RevantaSection>;
}
