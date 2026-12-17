import type {Metadata} from 'next';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import AwayCards from '@/components/quiet/AwayCards';
import s from '@/components/quiet/Quiet.module.css';
import {availability,profile} from '@/data/profile';
export const metadata:Metadata={title:'About · Sumit Sharma',description:'Sumit Sharma is a design engineer in India, open to remote design engineer and founding engineer roles.',alternates:{canonical:'/about'}};
const beliefs=[
 {key:'perspective',label:'There’s room for more than one perspective.',href:'https://medium.com/@sumitsharma9128/is-the-glass-half-empty-or-half-full-d4c8c097557e'},
 {key:'identity',label:'Identity needs more than one root.',href:'https://medium.com/write-a-catalyst/when-love-redefines-you-and-how-you-deal-when-its-over-39f5ed066748'},
 {key:'building',label:'Building is only part of the work.',href:'https://medium.com/@sumitsharma9128/building-is-no-longer-the-hard-part-e83538ae79ad'},
];
const contact=[
 {key:'email',label:'Email',meta:profile.email,href:`mailto:${profile.email}`},
 {key:'call',label:'Book a 15-minute call',meta:'Cal.com',href:profile.calendar},
 {key:'resume',label:'Résumé',meta:'PDF on Google Drive',href:profile.resume},
 {key:'linkedin',label:'LinkedIn',meta:'sumitsharma4',href:profile.linkedin},
];
export default function About(){return <>
 <header className={s.pageIntro}><h1>About</h1><p>I’m Sumit Sharma, a design engineer. I build for the web, from the first interface to the details of how it works, and make small tools for people who build interfaces.</p></header>
 <section className={r.section}><SectionHead title="Work with me"/><p className={s.note}>I’m open to {availability.roles}, {availability.terms}. I’ve worked remotely with a team in Tokyo, and I’m on IST in {profile.location}.</p><Rows items={contact}/></section>
 <section className={r.section}><SectionHead title="Outside work"/><AwayCards/></section>
 <section className={r.section}><SectionHead title="Things I believe"/><Rows items={beliefs}/></section>
 </>}
