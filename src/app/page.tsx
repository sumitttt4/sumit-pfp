import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Greeting from '@/components/quiet/Greeting';
import PreviewLink from '@/components/quiet/PreviewLink';
import ProjectViews from '@/components/quiet/ProjectViews';
import GithubActivity from '@/components/quiet/GithubActivity';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import posts from '@/data/blog';
import {experience,profile} from '@/data/profile';
import {featuredProjects} from '@/data/quiet';
import h from '@/components/quiet/Home.module.css';
export const metadata:Metadata={title:'Sumit Sharma · Design engineer',description:'Design engineer in India. I design and build interfaces for AI products, from Figma to production React. Open to remote roles and contract work.',alternates:{canonical:'/'}};
const project=(slug:string)=>featuredProjects.find(p=>p.slug===slug)!;
const ext={target:'_blank',rel:'noreferrer'};
/* "Aug 2026 to Present" → "August 2026 to present"; "Feb 2026 to Jun 2026" → "February to June 2026". */
const MONTHS:Record<string,string>={Jan:'January',Feb:'February',Mar:'March',Apr:'April',May:'May',Jun:'June',Jul:'July',Aug:'August',Sep:'September',Oct:'October',Nov:'November',Dec:'December'};
const full=(d:string)=>d.replace(/^([A-Z][a-z]{2})\b/,m=>MONTHS[m]??m);
const years=(date:string)=>{const [a,b]=date.split(' to ');if(b==='Present')return `${full(a)} to present`;if(!b)return full(a);const [am,ay]=a.split(' '),[bm,by]=b.split(' ');return ay===by?`${full(am)} to ${full(bm)} ${by}`:`${full(a)} to ${full(b)}`};
const collections=[
 {key:'writing',label:'Writing',meta:'On building, and on life',href:'/blog'},
 {key:'craft',label:'Craft',meta:'Tools I use',href:'/craft'},
 {key:'about',label:'About',meta:'Me, outside work',href:'/about'},
 {key:'resume',label:'Résumé',meta:'For hiring managers',href:profile.resume},
];
const latest=[...posts].sort((a,b)=>new Date(b.date).getTime()-new Date(a.date).getTime()).slice(0,4);
export default function Home(){return <>
 <section className={h.hero}>
  <div className={h.identity}><span className={h.avatar}><Image src="/avatar.jpg" alt="" fill sizes="56px" priority/></span><div><Greeting className={h.greeting}/><h1 className={h.name}>Sumit Sharma</h1><p className={h.role}>Design engineer</p></div></div>
  <div className={h.about}>
   <p>I design and build interfaces for AI products, from Figma to production React. I’m a design engineer at an AI startup, where I work across design, frontend and backend, and I make small, focused tools like <PreviewLink {...project('glyph')}/>, <PreviewLink {...project('iconslab')}/> and <PreviewLink {...project('design-skill')}/>.</p>
   <p>I’ve worked remotely with a team in Tokyo, and I’m open to remote roles and contract work.</p>
   <p>You can <a href={profile.calendar} {...ext}>book a 15-minute call</a>, read my <a href={profile.resume} {...ext}>résumé</a>, or reach me on <a href={profile.linkedin} {...ext}>LinkedIn</a>, <a href={profile.github} {...ext}>GitHub</a>, <a href={profile.twitter} {...ext}>X</a> or by <a href={`mailto:${profile.email}`}>email</a>.</p>
  </div>
 </section>
{/* Selected work leads, right under the intro; Collections follow the experience. */}
 <section className={r.section}><ProjectViews title="Selected work" storageKey="view-featured" projects={featuredProjects} more={<Link className={r.more} href="/projects">All</Link>}/></section>
 <section className={r.section}><SectionHead title="Experience"/><Rows items={experience.map(job=>({key:job.company,label:job.company,meta:`${job.role.split(' · ')[0]} · ${years(job.date)}`,href:job.href}))}/></section>
 <section className={r.section}><SectionHead title="Collections"/><Rows items={collections}/></section>
 <section className={r.section}><SectionHead title="Latest writing" more={<Link className={r.more} href="/blog">All</Link>}/><Rows items={latest.map(p=>({key:p.slug,label:p.title,meta:new Date(p.date).toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'}),href:p.link??`/blog/${p.slug}`}))}/></section>
 <GithubActivity className={r.section} head={<SectionHead title="Activity" more={<a className={r.more} href={profile.github} {...ext}>@sumitttt4</a>}/>}/>
 </>}
