import ProjectViews from '@/components/quiet/ProjectViews';
import {allProjects} from '@/data/quiet';
import s from '@/components/quiet/Quiet.module.css';
import {rowStyles as r} from '@/components/quiet/Rows';
export default function Projects(){return <>
 <header className={s.pageIntro}><h1>Work</h1><p>Things I’ve built, and a few I’m still building.</p></header>
 <section className={r.section}><ProjectViews title="All projects" storageKey="view-work" projects={allProjects}/></section>
</>}
