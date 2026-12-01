import {personalProfiles} from '@/data/quiet';
import {Arrow} from './Icons';
import h from './Home.module.css';
const pick=(name:string)=>personalProfiles.find(p=>p.name===name)!;
/* Outside work: brand-coloured tiles with each service's logo, no screenshots. Scrolls sideways on phones. */
const away=[
 {kind:'Films',...pick('Letterboxd'),tile:'#14181c',mark:'/logos/letterboxd.svg',tint:'none'},
 {kind:'Music',...pick('Spotify'),tile:'#1ed760',mark:'/logos/spotify.svg',tint:'none'},
 {kind:'Learning Spanish',...pick('Duolingo'),tile:'#58cc02',mark:'/logos/duolingo.svg',tint:'brightness(0) invert(1)'},
];
export default function AwayCards(){return <div className={h.cards}>{away.map(item=><a key={item.name} className={h.card} href={item.href} target="_blank" rel="noreferrer">
 <span className={h.tile} style={{'--tile':item.tile} as React.CSSProperties}>
  {/* eslint-disable-next-line @next/next/no-img-element */}
  <img src={item.mark} alt={item.name} className={h.tileMark} style={{filter:item.tint}}/>
 </span>
 <span className={h.cardKind}>{item.kind}</span>
 <span className={h.cardName}>{item.name}<Arrow size={12} className={h.cardArrow} aria-hidden="true"/></span>
 <span className={h.cardNote}>{item.note}</span>
</a>)}</div>}
