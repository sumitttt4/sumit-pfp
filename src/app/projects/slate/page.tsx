import {Arrow} from '@/components/quiet/Icons';
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
const site="https://motion-videos-nine.vercel.app";
export const metadata: Metadata = { title: "Slate · Sumit Sharma", description: "A library of crafted launch films you can make yours.", alternates: { canonical: "/projects/slate" } };
export default function SlateProject() { return (
<article className="page-content glyph-project">
<Link className="text-link" href="/projects">All projects</Link>
<header className="page-heading">
<h1>Slate</h1>
<p>A demo library of launch films. Swap in your brand name, copy and colours, and the preview updates as you type.</p>
<div className="project-footnote">
<a className="text-link" href={site} target="_blank" rel="noreferrer">Visit Slate <Arrow/></a>
<a className="text-link" href={`${site}/library`} target="_blank" rel="noreferrer">Browse the library <Arrow/></a>
</div>
</header>
<dl className="project-facts">
<dt>Status</dt><dd>Demo, in early access</dd>
<dt>Preview</dt><dd>Remotion, re-rendered in the browser as you edit</dd>
</dl>
<figure className="glyph-output">
<Image alt="Slate's live preview of The Benchmark beside the brand name, headline, website and colour fields." width={1600} height={641} priority sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/slate-customize.jpg"/>
<figcaption>Editing a film with a sample brand.</figcaption>
</figure>
<div className="story-prose">
<section>
<h2>How it works</h2>
<p>Pick a film, change the text and colours, and the Remotion preview re-renders in the browser.</p>
</section>
<section>
<h2>Status</h2>
<p>It’s a demo for now. The library and the live preview are open to try.</p>
</section>
</div>
<figure className="project-visual">
<div className="project-image-frame"><Image alt="The Slate homepage: Launch films, made one by one. Then made yours." fill sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/slate-2026-11-24.jpg"/></div>
</figure>
</article>
); }
