import { motion } from "framer-motion"
import type { ComponentType, MouseEvent, ReactNode, SVGProps } from "react"
import {
  ExternalLink,
  Globe,
  MapPin,
  MessagesSquare,
  Mic,
  Presentation,
} from "lucide-react"

// ─────────────────────────────────────────────────────────────
// CRCE — Speaking Engagements page · self-contained React component (TypeScript)
// Drop into your Astro/Vite project as: src/components/SpeakingPage.tsx
// Page wrapper: src/exports/speaking.astro
// Requires: react, framer-motion, lucide-react, tailwindcss
// Fonts (same as crce.info): Roboto + Roboto Condensed — add the Google Fonts
// <link> in your Layout.astro for the full effect.
// All content lives at the top — edit the arrays to update the page.
// ─────────────────────────────────────────────────────────────

type IconType = ComponentType<SVGProps<SVGSVGElement>>

const COLORS = {
  maroon: "#7A003C",
  maroonLight: "#8B0A46",
  maroonDeep: "#12000c",
  gold: "#FDBF38",
  cream: "#f5ede2",
  beige: "#f7f0e2",
  ink: "#1a1a1a",
  body: "#3d3d3d",
}

const FONTS = {
  heading: "'Roboto Condensed', 'Roboto', ui-sans-serif, system-ui, sans-serif",
  body: "'Roboto', ui-sans-serif, system-ui, sans-serif",
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const SHADOW_CARD =
  "0 1px 2px -1px rgba(26,0,16,0.14), 0 16px 32px -22px rgba(26,0,16,0.4), 0 38px 70px -46px rgba(122,0,60,0.5)"
const SHADOW_CARD_HOVER =
  "0 2px 4px -1px rgba(26,0,16,0.16), 0 26px 48px -24px rgba(26,0,16,0.36), 0 58px 94px -42px rgba(122,0,60,0.55)"

const BORDER_REST = "rgba(253,191,56,0.3)"
const BORDER_HOVER = "rgba(253,191,56,0.5)"

const DOT_PATTERN =
  "radial-gradient(circle, rgba(122,0,60,0.14) 1px, transparent 1px)"
const DOT_STRONG =
  "radial-gradient(circle, rgba(253,191,56,0.8) 1px, transparent 1px)"

type Paper = { title: string; role?: string }

type ConferenceTalk = {
  name: string
  host: string
  location: string
  date: string
  url: string
  papers: Paper[]
}

type InvitedTalk = {
  venue: string
  event: string
  location: string
  date: string
  url?: string
  paper: string
}

const CONFERENCE_TALKS: ConferenceTalk[] = [
  {
    name: "Canadian Entrepreneurship Research Conference",
    host: "Ivey Business School, Western University",
    location: "London, Ontario",
    date: "May 2026",
    url: "https://www.ivey.uwo.ca/news/canadian-entrepreneurship-research-conference/",
    papers: [
      {
        title: "Entrepreneurship Careers in the Future",
        role: "Discussant / panel participation",
      },
      {
        title:
          "Provincializing Schumpeter: Adaptive Recombination in Constraint-Driven Entrepreneurship",
        role: "Editors’ discussant",
      },
      {
        title:
          "The Ties That Free: Reconfiguring Dependence in Entrepreneurial Emancipation",
      },
    ],
  },
  {
    name: "EGOS Colloquium",
    host: "European Group for Organizational Studies",
    location: "Bergamo, Italy",
    date: "June 2026",
    url: "https://www.egos.org/",
    papers: [
      { title: "Institutional Work in Crisis" },
      {
        title:
          "When Recombination Meets Constraint: Rethinking Schumpeterian Entrepreneurship",
      },
    ],
  },
]

const INVITED_TALKS: InvitedTalk[] = [
  {
    venue: "University of Tel Aviv",
    event: "Entrepreneurship and Strategy Conference",
    location: "Tel Aviv, Israel",
    date: "October 26",
    url: "https://en-coller.tau.ac.il/",
    paper: "Institutional Work in Crisis",
  },
  {
    venue: "University of Bologna",
    event: "Departmental Seminar",
    location: "Bologna, Italy",
    date: "November 5",
    url: "https://www.unibo.it/en",
    paper: "Institutional Work in Crisis",
  },
  {
    venue: "NIES",
    event:
      "Necessity & Inclusive Entrepreneurship Salon · organized by Katrin Smolka",
    location: "Virtual",
    date: "November 10",
    paper: "Institutional Work in Crisis",
  },
]

const HERO_FLOATING = [
  { Icon: Mic, x: "9%", y: "20%", size: 30, delay: 0, duration: 8 },
  { Icon: Globe, x: "87%", y: "15%", size: 24, delay: 1.1, duration: 7 },
  { Icon: Presentation, x: "82%", y: "70%", size: 30, delay: 0.5, duration: 9 },
  {
    Icon: MessagesSquare,
    x: "13%",
    y: "72%",
    size: 24,
    delay: 1.7,
    duration: 7.5,
  },
]

const fadeUpCard = {
  hidden: { opacity: 0, y: 38, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: EASE },
  },
}

const staggerCards = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.08 } },
}

const liftHover = {
  y: -9,
  scale: 1.012,
  transition: { duration: 0.4, ease: EASE },
}

// No explicit CSSProperties annotation: framer-motion's MotionStyle rejects the
// `| undefined` optional props that appear under exactOptionalPropertyTypes.
const cardRest = () => ({ borderColor: BORDER_REST, boxShadow: SHADOW_CARD })
const cardHover = () => ({
  borderColor: BORDER_HOVER,
  boxShadow: SHADOW_CARD_HOVER,
})

function hoverCard(event: MouseEvent<HTMLElement>) {
  Object.assign(event.currentTarget.style, cardHover())
}

function restCard(event: MouseEvent<HTMLElement>) {
  Object.assign(event.currentTarget.style, cardRest())
}

type RevealProps = { children: ReactNode; delay?: number; className?: string }

function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
      variants={{
        hidden: { opacity: 0, y: 26 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, delay, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

type SectionHeadingProps = {
  icon: IconType
  title: string
  accent: string
  description?: string
  tone?: "light" | "dark"
}

function SectionHeading({
  icon: Icon,
  title,
  accent,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark"
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-3 rounded-full px-6 py-3"
          style={{
            backgroundColor: dark ? COLORS.gold : "#401222",
            boxShadow: dark
              ? "0 16px 30px -18px rgba(253,191,56,0.9)"
              : "0 16px 30px -18px rgba(64,18,34,0.7)",
          }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{
              backgroundColor: dark
                ? "rgba(122,0,60,0.1)"
                : "rgba(255,255,255,0.12)",
            }}
          >
            <Icon
              className="h-4 w-4"
              style={{ color: dark ? COLORS.maroon : COLORS.gold }}
            />
          </span>
          <h2
            className="text-xl leading-none font-black md:text-2xl"
            style={{
              color: dark ? COLORS.maroonDeep : "#ffffff",
              fontFamily: FONTS.heading,
            }}
          >
            {title}{" "}
            <span style={{ color: dark ? COLORS.maroon : COLORS.gold }}>
              {accent}
            </span>
          </h2>
        </motion.div>
      </div>
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "6rem", opacity: 1 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.9, delay: 0.22, ease: EASE }}
        className="mx-auto mt-6 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${
            dark ? "rgba(253,191,56,0.7)" : COLORS.gold
          }, transparent)`,
        }}
        aria-hidden="true"
      />
      {description && (
        <p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed"
          style={{ color: dark ? "rgba(255,255,255,0.7)" : "#4a4a4a" }}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

function SpeakingHero() {
  return (
    <section
      className="relative isolate overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #12000c 0%, #7A003C 50%, #3a0020 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{ backgroundImage: DOT_STRONG, backgroundSize: "40px 40px" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(253,191,56,0.4) 0%, rgba(253,191,56,0) 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(122,0,60,0.14) 0%, rgba(122,0,60,0) 70%)",
        }}
        aria-hidden="true"
      />

      {HERO_FLOATING.map(({ Icon, x, y, size, delay, duration }, index) => (
        <motion.div
          key={index}
          className="pointer-events-none absolute hidden sm:block"
          style={{ left: x, top: y, color: "rgba(122,0,60,0.14)" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0.45],
            scale: 1,
            y: [0, -18, 0],
            rotate: [0, 8, -4, 0],
          }}
          transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <Icon style={{ width: size, height: size }} />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-2.5 backdrop-blur-md"
          style={{ backgroundColor: "rgba(253,191,56,0.1)" }}
        >
          <Mic className="h-4 w-4" style={{ color: COLORS.gold }} />
          <span className="text-xs font-semibold tracking-widest text-white/70 uppercase">
            CRCE — Speaking Engagements
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 text-4xl leading-[1.05] font-black tracking-tight md:text-6xl"
          style={{ fontFamily: FONTS.heading, color: "#ffffff" }}
        >
          Speaking <span style={{ color: COLORS.gold }}>Engagements</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          Conferences, panels, and invited talks where CRCE researchers share
          work on refugee entrepreneurship, necessity entrepreneurship, and
          institutional change.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto mt-9 h-[3px] w-28 origin-center rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          }}
          aria-hidden="true"
        />
      </div>

      <div
        className="absolute right-0 bottom-0 left-0 h-1"
        style={{ background: COLORS.gold }}
        aria-hidden="true"
      />
    </section>
  )
}

function ConferenceEngagements() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-28"
      style={{ backgroundColor: COLORS.beige }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{ backgroundImage: DOT_PATTERN, backgroundSize: "38px 38px" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 -right-24 h-80 w-80 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(253,191,56,0.35) 0%, rgba(253,191,56,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={Presentation}
          title="Conference"
          accent="Appearances"
          description="Papers presented, panels joined, and discussions led at scholarly conferences through 2026."
        />

        <motion.ul
          variants={staggerCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid items-stretch gap-8 md:grid-cols-2"
        >
          {CONFERENCE_TALKS.map((conference, index) => (
            <motion.li
              key={conference.name}
              variants={fadeUpCard}
              whileHover={liftHover}
              transition={{ duration: 0.4, ease: EASE }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border p-8 sm:p-9"
              style={{ ...cardRest(), backgroundColor: "#5A0730" }}
              onMouseEnter={hoverCard}
              onMouseLeave={restCard}
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
                }}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-4">
                <span
                  className="text-3xl leading-none font-black"
                  style={{
                    fontFamily: FONTS.heading,
                    background: `linear-gradient(135deg, ${COLORS.gold}, rgba(253,191,56,0.8), rgba(122,0,60,0.5))`,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className="inline-flex shrink-0 items-center rounded-full px-3.5 py-1 text-sm font-black tracking-[0.08em] transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundColor: COLORS.gold,
                    color: COLORS.maroonDeep,
                    fontFamily: FONTS.heading,
                    boxShadow:
                      "0 2px 10px -2px rgba(253,191,56,0.75), inset 0 0 0 1px rgba(253,191,56,0.6)",
                  }}
                >
                  {conference.date}
                </span>
              </div>

              <h3
                className="mt-4 text-xl leading-snug font-black"
                style={{ color: "#ffffff", fontFamily: FONTS.heading }}
              >
                {conference.name}
              </h3>
              <p
                className="mt-1.5 text-[11px] font-bold uppercase"
                style={{ color: COLORS.gold, letterSpacing: "0.16em" }}
              >
                {conference.host}
              </p>
              <p
                className="mt-2 flex items-center gap-1.5 text-sm"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                <MapPin
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: COLORS.gold }}
                />
                {conference.location}
              </p>

              <ul
                className="mt-5 space-y-3 pt-5"
                style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
              >
                {conference.papers.map((paper) => (
                  <li
                    key={paper.title}
                    className="flex items-start justify-between gap-3 border-l-2 pl-3"
                    style={{ borderLeftColor: "rgba(253,191,56,0.7)" }}
                  >
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(255,255,255,0.8)" }}
                    >
                      <em>{paper.title}</em>
                    </p>
                    {paper.role && (
                      <span
                        className="mt-0.5 shrink-0 rounded-full px-2.5 py-1 text-right text-[9px] leading-tight font-bold uppercase"
                        style={{
                          backgroundColor: COLORS.maroonLight,
                          color: "#ffffff",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {paper.role}
                      </span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <a
                  href={conference.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between pt-4 text-sm font-bold hover:underline"
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    color: COLORS.gold,
                  }}
                >
                  Conference website
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function InvitedTalks() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-28"
      style={{ backgroundColor: COLORS.cream }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(122,0,60,0.2), transparent)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{ backgroundImage: DOT_PATTERN, backgroundSize: "38px 38px" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 -left-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(122,0,60,0.16) 0%, rgba(122,0,60,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={Mic}
          title="Invited"
          accent="Presentations"
          description="Research shared with academic audiences at universities and research communities."
        />

        <motion.ul
          variants={staggerCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid items-stretch gap-8 md:grid-cols-3"
        >
          {INVITED_TALKS.map((talk) => (
            <motion.li
              key={`${talk.venue}-${talk.date}`}
              variants={fadeUpCard}
              whileHover={liftHover}
              transition={{ duration: 0.4, ease: EASE }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border p-8"
              style={{ ...cardRest(), backgroundColor: "#5A0730" }}
              onMouseEnter={hoverCard}
              onMouseLeave={restCard}
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
                }}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-3">
                <span
                  className="inline-flex shrink-0 items-center rounded-full px-3.5 py-1 text-sm font-black tracking-[0.08em] transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundColor: COLORS.maroonLight,
                    color: "#ffffff",
                    fontFamily: FONTS.heading,
                    boxShadow:
                      "0 2px 10px -2px rgba(168,0,84,0.6), inset 0 0 0 1px rgba(255,255,255,0.2)",
                  }}
                >
                  {talk.date}
                </span>
                <span
                  className="flex items-center gap-1.5 pt-1 text-right text-[10px] leading-tight font-bold uppercase"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    letterSpacing: "0.12em",
                  }}
                >
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: COLORS.gold }}
                  />
                  {talk.location}
                </span>
              </div>

              <h3
                className="mt-4 text-lg leading-snug font-black"
                style={{ color: "#ffffff", fontFamily: FONTS.heading }}
              >
                {talk.venue}
              </h3>
              <p
                className="mt-1.5 text-sm leading-relaxed"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {talk.event}
              </p>

              <div className="mt-auto pt-5">
                <p
                  className="border-l-2 pl-3 text-sm leading-relaxed"
                  style={{
                    borderLeftColor: "rgba(253,191,56,0.7)",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  <em>{talk.paper}</em>
                </p>

                {talk.url && (
                  <a
                    href={talk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-between pt-4 text-sm font-bold hover:underline"
                    style={{
                      borderTop: "1px solid rgba(255,255,255,0.1)",
                      color: COLORS.gold,
                    }}
                  >
                    Institution website
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export default function SpeakingPage() {
  return (
    <div style={{ backgroundColor: COLORS.beige, fontFamily: FONTS.body }}>
      <SpeakingHero />
      <ConferenceEngagements />
      <InvitedTalks />
    </div>
  )
}
