import Link from 'next/link';
import {Rows,SectionHead,rowStyles as r} from '@/components/quiet/Rows';
import s from '@/components/quiet/Quiet.module.css';
export const metadata={title:'Not found · Sumit Sharma'};
export default function NotFound(){return <>
 <header className={s.pageIntro}><h1>Page not found</h1><p>This page doesn’t exist, or it moved. <Link className={s.editorialLink} href="/">Head home</Link>, or try one of these.</p></header>
 <section className={r.section}><SectionHead title="Try"/><Rows items={[{key:'work',label:'Work',meta:'Projects',href:'/projects'},{key:'writing',label:'Writing',meta:'On building, and on life',href:'/blog'},{key:'about',label:'About',meta:'Me, outside work',href:'/about'}]}/></section>
 </>}
