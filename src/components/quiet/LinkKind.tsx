import {Arrow} from './Icons';
import s from './Quiet.module.css';
/* Tells a case study on this site apart from a live site that opens in a new tab. Render it inside the link so it is part of the link's name. */
export default function LinkKind({caseStudy}:{caseStudy:boolean}){
 return caseStudy?<>{" "}<span className={s.linkKind}>Case study</span></>:<><Arrow size={12} className={s.linkKindArrow}/><span className={s.srOnly}> (live site, opens in a new tab)</span></>;
}
