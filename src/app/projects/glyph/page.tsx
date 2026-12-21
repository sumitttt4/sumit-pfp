import {Arrow} from '@/components/quiet/Icons';
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Glyph · Sumit Sharma", description: "A brand identity generator: logo, colours, type and the code to use them.", alternates: { canonical: "/projects/glyph" } };
export default function GlyphProject() { return (
<article className="page-content glyph-project">
<Link className="text-link" href="/projects">All projects</Link>
<header className="page-heading">
<h1>Glyph</h1>
<p>A brand identity generator. Describe your product and get a logo, colours, type, and the code to use them. I built it on my own and launched it in February 2026.</p>
<div className="project-footnote">
<a className="text-link" href="https://glyph.software" target="_blank" rel="noreferrer">Try Glyph <Arrow/></a>
<a className="text-link" href="https://x.com/sumitthq/status/2027032028584276128" target="_blank" rel="noreferrer">Launch demo <Arrow/></a>
<Link className="text-link" href="/blog/building-glyph">Building Glyph</Link>
</div>
</header>
{/* Facts only, from this page and the Building Glyph post. */}
<dl className="project-facts">
<dt>Role</dt><dd>Solo: design, build, payments and launch</dd>
<dt>Launched</dt><dd>February 2026, on X, Reddit and Peerlist</dd>
<dt>Status</dt><dd>Live, paid product</dd>
<dt>Outputs</dt><dd>Logo, palette, fonts, Tailwind config, CSS variables, a React logo component and a prompt for AI builders</dd>
</dl>
<figure className="project-visual">
<div className="project-image-frame">
<Image alt="The Glyph homepage: Meet your new design team, with an idea or website input and example prompts." fill priority quality={90} sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/glyph-2026-12-21.jpg" />
</div>
</figure>
<div className="story-prose">
<section>
<h2>Why I made it</h2>
<p>A logo on its own isn’t a brand. You also need colours, type, and a way to get all of it into the product you’re building. I wanted one flow for that, ending in code rather than a folder of files.</p>
</section>
<section>
<h2>How it works</h2>
<p>You describe the product, then adjust the logo, palette, and fonts one step at a time, with light and dark previews. At the end you export Tailwind config, CSS variables, a React logo component, and a prompt for your AI builder.</p>
</section>
</div>
<figure className="glyph-output">
<Image alt="A Glyph identity across a palette, logo, business cards, a website preview, and type specimen." width={1599} height={1599} sizes="(max-width: 684px) calc(100vw - 40px), 620px" src="/projects/glyph-brand-output.webp" />
<figcaption>An identity made with Glyph.</figcaption>
</figure>
<div className="story-prose">
<section>
<h2>What I learned</h2>
<p>I built it for developers, but a lot of the people who paid were non-technical founders who just wanted a brand quickly. The code exports matter less to them than I expected.</p>
<p>Payments are part of the product too. One subscriber paid and didn’t get access, and I fixed it by hand. That can’t be the plan, so getting access right is now as important to me as the generator.</p>
</section>
<section>
<h2>Tradeoffs</h2>
<p>I chose to end the flow in code, with grid-based SVG logos and exports for React and Tailwind, rather than a folder of files. That ties design decisions to implementation for developers, but it’s a weaker pitch for non-technical founders, and I haven’t settled how much the exports should lead.</p>
<p>The manual fix for the access issue, an upgrade by hand and an extra month, worked for one subscriber. It wouldn’t work at any scale.</p>
</section>
<section>
<h2>What’s next</h2>
<p>I’m working on output quality and consistency, and deciding which improvements matter before making bigger changes.</p>
<p>I wrote more about it in <Link className="inline-link" href="/blog/building-glyph">Building Glyph</Link>.</p>
</section>
</div>
</article>
); }
