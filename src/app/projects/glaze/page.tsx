import {Arrow} from '@/components/quiet/Icons';
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
const site="https://glazeui.xyz";
const install="npx shadcn@latest add sumitttt4/glazeui/glaze#main";
export const metadata: Metadata = { title: "Glaze · Sumit Sharma", description: "93 free React components for interfaces, AI and voice, each in four finishes.", alternates: { canonical: "/projects/glaze" } };
export default function GlazeProject() { return (
<article className="page-content glyph-project">
<Link className="text-link" href="/projects">All projects</Link>
<header className="page-heading">
<h1>Glaze</h1>
<p>An open-source React component library: 93 components for interfaces, AI and voice, each in four finishes. Install any of them with one shadcn command.</p>
<div className="project-footnote">
<a className="text-link" href={site} target="_blank" rel="noreferrer">Visit Glaze <Arrow/></a>
<a className="text-link" href={`${site}/docs`} target="_blank" rel="noreferrer">Read the docs <Arrow/></a>
<a className="text-link" href="https://github.com/sumitttt4/glazeui" target="_blank" rel="noreferrer">Code on GitHub <Arrow/></a>
</div>
</header>
<dl className="project-facts">
<dt>Status</dt><dd>Open source</dd>
<dt>Scope</dt><dd>93 components for interfaces, AI and voice, plus animated icons</dd>
<dt>Finishes</dt><dd>Normal, Glass, Frost and Aurora</dd>
<dt>Install</dt><dd>One shadcn command from a public registry</dd>
</dl>
<figure className="glyph-output">
<Image alt="The same Join the beta card shown in the Normal, Glass, Frost and Aurora finishes." width={1600} height={674} priority sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/glaze-finishes.jpg"/>
<figcaption>One component in Normal, Glass, Frost and Aurora.</figcaption>
</figure>
<div className="story-prose">
<section>
<h2>What’s in it</h2>
<p>Everyday UI, AI and voice components, and animated icons, with docs and theming. Everything installs from a public registry.</p>
</section>
<section>
<h2>Four finishes</h2>
<p>Every component comes in Normal, Glass, Frost and Aurora. One attribute switches the whole page, or you can set it on a single element and keep the rest solid.</p>
<pre className="install-command"><code>{`<html data-material="solid">`}</code></pre>
</section>
<section>
<h2>Install</h2>
<p>Components install with one shadcn command from the public registry:</p>
<pre className="install-command"><code>{install}</code></pre>
<p>The <a className="inline-link" href={`${site}/docs/installation`} target="_blank" rel="noreferrer">installation guide</a> has setup, theming and the full list.</p>
</section>
</div>
<figure className="project-visual">
<div className="project-image-frame"><Image alt="The Glaze homepage: React components, solid or glass, with live components below a finish switcher." fill sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/glaze-2026-11-24.jpg"/></div>
</figure>
</article>
); }
