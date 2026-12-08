"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "motion/react";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { experience, profile } from "@/data/profile";
import { featuredProjects, type QuietProject } from "@/data/quiet";
import s from "./designengineer.module.css";

const Dithering = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.Dithering),
  { ssr: false }
);

type DitherShape = "sphere" | "warp" | "ripple" | "swirl";

const SHAPES: DitherShape[] = ["sphere", "warp", "ripple", "swirl"];

const DITHER_COLORS = {
  light: { front: "#2457ea", back: "#fffdf9" },
  dark: { front: "#7aa2ff", back: "#0a0a0a" },
  blueprint: { front: "#9db4ff", back: "#1a2c63" },
};

const COMPACT_PROJECTS = featuredProjects.slice(0, 4);

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 30,
  mass: 0.75,
};

function extractYear(dateStr: string): string {
  const match = dateStr.match(/\b(20\d{2})\b/);
  return match ? match[1] : dateStr;
}

function HandXIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.6 4.4 15.8 19.6h3.7L8.2 4.4z" />
      <path d="M18.9 4.6 5.1 19.5" />
    </svg>
  );
}

function HandGitHubIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.2 5.4c.1-1 .9-1.8 2-1.9 3.8-.3 7.8-.2 11.7.1 1.2.1 2 .9 2.1 2.1.3 4.1.2 8.2-.2 12.2-.1 1.1-1 1.9-2.1 2-3.9.3-7.9.3-11.7-.1-1.1-.1-1.9-1-2-2.1-.2-4-.1-8.2.2-12.3Z" />
      <path d="M9.6 19.2v-2.2c0-.6.2-1.1.6-1.4-2-.2-4-.9-4-4.1 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.4.9a8.4 8.4 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.3 0 3.2-2 3.9-4 4.1.4.3.7.9.7 1.8v1.8" />
    </svg>
  );
}

function WorkMark({ company }: { company: string }) {
  if (company.toLowerCase() === "glyph") {
    return (
      <span className={s.workIcon} aria-hidden="true">
        <Image
          src="/brands/glyph.svg"
          alt=""
          width={18}
          height={18}
          unoptimized
          className={s.brandMark}
        />
      </span>
    );
  }

  return (
    <span className={s.workIcon} aria-hidden="true">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="5.4" r="2.1" />
        <path d="M6.4 10.2c1.8 1.5 3.6 2 5.6 2s3.8-.5 5.6-2" />
        <path d="M9.1 12.1c-.2 2.3-.4 4.5-.2 6.8l3.1-2.1 3.1 2.1c.2-2.3 0-4.5-.2-6.8" />
      </svg>
    </span>
  );
}

const DraggableTopCard = forwardRef<
  HTMLDivElement,
  {
    project: QuietProject;
    exitDir: number;
    onDismiss: (dir: number) => void;
    onDragState: (dragging: boolean) => void;
  }
>(function DraggableTopCard(
  { project, exitDir, onDismiss, onDragState },
  ref
) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-140, 0, 140], [-11, 0, 11]);
  const draggedRef = useRef(false);

  function handleDragStart() {
    draggedRef.current = true;
    onDragState(true);
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) {
    onDragState(false);
    const shouldDismiss =
      Math.abs(info.offset.x) > 54 || Math.abs(info.velocity.x) > 260;
    if (shouldDismiss) {
      onDismiss(info.offset.x >= 0 ? 1 : -1);
    }
    setTimeout(() => {
      draggedRef.current = false;
    }, 60);
  }

  return (
    <motion.div
      ref={ref}
      className={s.deckCard}
      style={{ x, rotate, zIndex: 3 }}
      initial={{ scale: 0.92, y: -10, opacity: 0 }}
      animate={{ scale: 1, y: 0, x: 0, rotate: 0, opacity: 1 }}
      exit={{
        x: exitDir * 210,
        rotate: exitDir * 14,
        scale: 0.9,
        opacity: 0,
        transition: { duration: 0.24, ease: [0.32, 0, 0.67, 0] },
      }}
      transition={CARD_SPRING}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.68}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      whileHover={{ scale: 1.025 }}
      whileTap={{ scale: 0.97, cursor: "grabbing" }}
      onClick={(e) => {
        e.stopPropagation();
        if (!draggedRef.current) onDismiss(1);
      }}
    >
      <div className={s.deckCardInner}>
        {project.logo && (
          <Image
            src={project.logo}
            alt=""
            width={22}
            height={22}
            unoptimized
            className={s.deckLogo}
            draggable={false}
          />
        )}
        <div className={s.deckText}>
          <span className={s.deckTitle}>{project.name}</span>
          <span className={s.deckTagline}>{project.tagline}</span>
        </div>
        <span className={s.deckGrip} aria-hidden="true">
          <span />
          <span />
        </span>
      </div>
    </motion.div>
  );
});

export default function DesignEngineerPage({
  handwrittenClassName,
}: {
  handwrittenClassName: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [live, setLive] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDir, setExitDir] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const cycleNext = useCallback((dir = 1) => {
    setExitDir(dir);
    setActiveIndex((prev) => (prev + 1) % COMPACT_PROJECTS.length);
  }, []);

  useEffect(() => {
    setMounted(true);
    const el = cardRef.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    const sync = () => setLive(seen && !reduce.matches && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!live || hovered || dragging) return;
    const id = setInterval(() => cycleNext(1), 3800);
    return () => clearInterval(id);
  }, [live, hovered, dragging, cycleNext]);

  const shape = SHAPES[activeIndex % SHAPES.length];
  const palette =
    resolvedTheme === "blueprint"
      ? DITHER_COLORS.blueprint
      : resolvedTheme === "light"
        ? DITHER_COLORS.light
        : DITHER_COLORS.dark;

  const currentProject = COMPACT_PROJECTS[activeIndex];
  const nextProject = COMPACT_PROJECTS[(activeIndex + 1) % COMPACT_PROJECTS.length];
  const thirdProject = COMPACT_PROJECTS[(activeIndex + 2) % COMPACT_PROJECTS.length];

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${s.page} ${handwrittenClassName}`}>
        <main className={s.sheet}>
          <header className={s.header}>
            <Link href="/" className={s.identity} title="Back to sumitsharma.pro">
              <span className={s.avatarWrap}>
                <Image
                  src="/avatar.jpg"
                  alt={profile.name}
                  width={44}
                  height={44}
                  className={s.avatar}
                  priority
                />
                <svg
                  className={s.avatarRing}
                  viewBox="0 0 48 48"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M24.8 2.2C36.6 2.5 45.9 11.4 45.7 23.8C45.5 36.1 35.8 45.8 23.6 45.7C11.4 45.5 2.1 35.9 2.3 23.9C2.5 12.1 11.8 2.4 23.5 2.2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className={s.identityText}>
                <span className={s.name}>{profile.name}</span>
                <span className={s.domain}>{profile.twitterHandle}</span>
              </span>
            </Link>

            <div className={s.socials}>
              <a
                href={profile.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className={s.socialBtn}
              >
                <HandXIcon />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={s.socialBtn}
              >
                <HandGitHubIcon />
              </a>
            </div>
          </header>

          <section className={s.intro}>
            <h1 className={`${s.handwritten} ${s.headline}`}>
              hello my name is sumit and i am a design
              <br />
              engineer
            </h1>
          </section>

          <section className={s.section} aria-labelledby="work-heading">
            <h2 id="work-heading" className={`${s.handwritten} ${s.workHeading}`}>
              WORK
            </h2>
            <ul className={s.workList}>
              {experience.map((item) => (
                <li key={item.company} className={s.workRow}>
                  <div className={s.workLeft}>
                    <WorkMark company={item.company} />
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className={s.workLink}
                        title={`${item.company} - ${item.role}`}
                      >
                        {item.company}
                      </a>
                    ) : (
                      <span
                        className={s.workText}
                        title={`${item.company} - ${item.role}`}
                      >
                        {item.company}
                      </span>
                    )}
                  </div>
                  <span className={`${s.handwritten} ${s.workYear}`}>
                    {extractYear(item.date)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={s.section} aria-labelledby="projects-heading">
            <h2
              id="projects-heading"
              className={`${s.handwritten} ${s.projectsHeading}`}
            >
              Projects
            </h2>
            <ul className={s.projectList}>
              {COMPACT_PROJECTS.map((project) => (
                <li key={project.slug} className={s.projectRow}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className={s.projectLink}
                    title={project.tagline ?? project.description}
                  >
                    {project.logo && (
                      <Image
                        src={project.logo}
                        alt=""
                        width={15}
                        height={15}
                        unoptimized
                        className={s.projectLogo}
                      />
                    )}
                    <span className={s.projectName}>{project.name}</span>
                    <span className={s.projectHint}>{project.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section
            className={s.showcaseWrap}
            aria-label="Interactive motion and dither showcase"
          >
            <div
              ref={cardRef}
              className={s.showcaseCard}
              data-shape={shape}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onClick={() => cycleNext(1)}
              role="region"
              aria-label="Interactive spring card stack over live dither shader"
            >
              <div className={s.ditherStage} aria-hidden="true">
                {mounted && (
                  <Dithering
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                    }}
                    colorBack={palette.back}
                    colorFront={palette.front}
                    shape={shape}
                    type="4x4"
                    size={2.5}
                    scale={shape === "sphere" ? 0.95 : 0.72}
                    speed={live ? 0.42 : 0}
                  />
                )}
              </div>

              <div className={s.captionScrim} aria-hidden="true" />

              <div className={s.deckStage}>
                <motion.div
                  key={`back-${thirdProject.slug}`}
                  className={`${s.deckCard} ${s.deckCardGhost}`}
                  aria-hidden="true"
                  animate={{
                    y: hovered ? -20 : -14,
                    x: hovered ? -8 : 0,
                    rotate: hovered ? -3.6 : -1.5,
                    scale: 0.88,
                    opacity: 0.55,
                  }}
                  transition={CARD_SPRING}
                  style={{ zIndex: 1 }}
                >
                  <div className={s.deckCardInner}>
                    {thirdProject.logo && (
                      <Image
                        src={thirdProject.logo}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className={s.deckLogo}
                      />
                    )}
                    <div className={s.deckText}>
                      <span className={s.deckTitle}>{thirdProject.name}</span>
                      <span className={s.deckTagline}>
                        {thirdProject.tagline}
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  key={`mid-${nextProject.slug}`}
                  className={`${s.deckCard} ${s.deckCardGhost}`}
                  aria-hidden="true"
                  animate={{
                    y: hovered ? -10 : -7,
                    x: hovered ? 8 : 0,
                    rotate: hovered ? 3.2 : 1.4,
                    scale: 0.94,
                    opacity: 0.82,
                  }}
                  transition={CARD_SPRING}
                  style={{ zIndex: 2 }}
                >
                  <div className={s.deckCardInner}>
                    {nextProject.logo && (
                      <Image
                        src={nextProject.logo}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className={s.deckLogo}
                      />
                    )}
                    <div className={s.deckText}>
                      <span className={s.deckTitle}>{nextProject.name}</span>
                      <span className={s.deckTagline}>
                        {nextProject.tagline}
                      </span>
                    </div>
                  </div>
                </motion.div>

                <AnimatePresence mode="popLayout" initial={false}>
                  <DraggableTopCard
                    key={currentProject.slug}
                    project={currentProject}
                    exitDir={exitDir}
                    onDismiss={cycleNext}
                    onDragState={setDragging}
                  />
                </AnimatePresence>
              </div>

              <p className={`${s.handwritten} ${s.captionText}`}>
                ... some CSS animation
              </p>

              <svg
                className={s.sketchFrame}
                viewBox="0 0 460 220"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M19 6.5C118 3.2 332 2.4 438 5.8C449.5 6.2 455.2 13.4 455.8 26.5C457.6 74 458.1 146 455.2 194.5C454.4 206.2 448.6 213.4 436.8 214.2C334 217.4 122 216.8 21.5 214.1C10.2 213.7 4.8 206.8 4.2 195.4C2.4 148 2.8 76 4.6 25.8C5.1 13.2 10.1 6.8 19 6.5Z"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
