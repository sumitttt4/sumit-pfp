import Image from 'next/image';
import {personalProfiles} from '@/data/quiet';
import {Arrow} from './Icons';
import h from './Home.module.css';
import q from './Quiet.module.css';
const pick=(name:string)=>personalProfiles.find(p=>p.name===name)!;
const away=[{kind:'Films',...pick('Letterboxd')},{kind:'Music',...pick('Spotify')},{kind:'Learning Spanish',...pick('Duolingo')}];
/* Outside work: the real profiles as small visual cards. Scrolls sideways on phones. */
export default function AwayCards(){return <div className={h.cards}>{away.map(item=><a key={item.name} className={h.card} href={item.href} target="_blank" rel="noreferrer">
 <span className={`${h.cardImage} ${item.image.startsWith('/brands')?h.contain:''}`}><Image src={item.image} alt={`${item.name} profile`} fill sizes="(max-width:640px) 72vw, 220px"/></span>
 <span className={h.cardKind}>{item.kind}</span>
 <span className={h.cardName}><Image src={item.logo} alt="" width={14} height={14} unoptimized className={item.logo.includes('spotify')?q.spotify:item.logo.includes('duolingo')?q.duolingo:undefined}/>{item.name}<Arrow size={12} className={h.cardArrow} aria-hidden="true"/></span>
 <span className={h.cardNote}>{item.note}</span>
</a>)}</div>}
