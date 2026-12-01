import type {Metadata} from 'next';
import Tool from '@/components/quiet/Tool';
import ShaderShelf from '@/components/quiet/ShaderShelf';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import {stack} from '@/data/profile';
import s from '@/components/quiet/Quiet.module.css';
export const metadata:Metadata={title:'Craft · Sumit Sharma',alternates:{canonical:'/craft'}};
export default function Craft(){return <>
 <header className={s.pageIntro}><h1>Craft</h1><p>The tools I use every day, and people whose work I learn from.</p></header>
 <section className={r.section}><SectionHead title="Toolkit"/><Rows wrapMeta items={stack.map(group=>({key:group.title,label:group.title,meta:group.tools.map(([name,logo])=><Tool name={name} logo={logo} key={name}/>)}))}/></section>
 <section className={r.section}><SectionHead title="Shaders"/><p className={s.muted}>The sky on this site is a <a className={s.editorialLink} href="https://shaders.paper.design" target="_blank" rel="noreferrer">Paper Shaders</a> dither. These three are the ones I use most.</p><ShaderShelf/></section>
 <section className={r.section}><SectionHead title="People I learn from"/><Rows items={[{key:'emil',label:'Emil Kowalski',meta:'emilkowal.ski',href:'https://emilkowal.ski/'},{key:'rauno',label:'Rauno Freiberg',meta:'rauno.me',href:'https://rauno.me/'}]}/></section>
 </>}
