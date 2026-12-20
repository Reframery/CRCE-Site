import { motion } from "framer-motion"
import type { ComponentType, MouseEvent, ReactNode, SVGProps } from "react"
import {
  ArrowRight,
  Award,
  MapPin,
  Medal,
  Presentation,
  Star,
  Trophy,
} from "lucide-react"

// ─────────────────────────────────────────────────────────────
// CRCE — Awards & Honours page · self-contained React component (TypeScript)
// Drop into your Astro/Vite project as: src/components/AwardsPage.tsx
// Page wrapper: src/exports/awards.astro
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
  "0 1px 2px -1px rgba(26,0,16,0.16), 0 14px 28px -20px rgba(26,0,16,0.45), 0 34px 64px -44px rgba(122,0,60,0.55)"
const SHADOW_CARD_HOVER =
  "0 2px 4px -1px rgba(26,0,16,0.18), 0 24px 44px -22px rgba(26,0,16,0.4), 0 54px 90px -40px rgba(122,0,60,0.6)"

const BORDER_REST = "rgba(253,191,56,0.3)"
const BORDER_HOVER = "rgba(253,191,56,0.5)"

const DOT_PATTERN =
  "radial-gradient(circle, rgba(122,0,60,0.14) 1px, transparent 1px)"

type AwardItem = {
  title: string
  organization: string
  year?: string
  paperLead: string
  paper: string
}

const AWARDS: AwardItem[] = [
  {
    title: "Best International Paper",
    organization: "Academy of Management — Public and Nonprofit Division",
    year: "2026",
    paperLead: "For",
    paper:
      "Institutional Work in Crisis: Path Dependence in NGOs’ Reaction to the Ukrainian Refugees",
  },
  {
    title: "Carolyn Dexter Award Finalist",
    organization: "Academy of Management",
    year: "2026",
    paperLead: "For research on",
    paper: "Path Dependence in NGOs’ Reaction to the Ukrainian Refugees",
  },
  {
    title: "Honorable Mention Award",
    organization: "Administrative Sciences Association of Canada (ASAC)",
    paperLead: "For a paper on",
    paper: "Reframery’s incubation model",
  },
]

const CONFERENCE = {
  name: "ASAC Conference",
  location: "Calgary, Alberta",
  date: "May 2026",
  papers: [
    "Entrepreneurial Becoming Under Constraint: Identity Work and Divergent Trajectories Among Refugee Women",
    "Virtual Incubation for Marginalized Entrepreneurs: Activating Autonomy, Ingenuity, and Collective Action",
  ],
}

const HERO_FLOATING = [
  { Icon: Trophy, x: "8%", y: "20%", size: 30, delay: 0, duration: 8 },
  { Icon: Star, x: "88%", y: "14%", size: 22, delay: 1.1, duration: 7 },
  { Icon: Award, x: "82%", y: "70%", size: 30, delay: 0.5, duration: 9 },
  { Icon: Medal, x: "13%", y: "72%", size: 24, delay: 1.7, duration: 7.5 },
  { Icon: Star, x: "48%", y: "86%", size: 18, delay: 2.2, duration: 6.5 },
]

const HIGHLIGHTS = [
  "Academy of Management 2026",
  "Carolyn Dexter Finalist",
  "ASAC Honourable Mention",
]

const CARD_ICONS: IconType[] = [Trophy, Award, Star]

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
}

function SectionHeading({
  icon: Icon,
  title,
  accent,
  description,
}: SectionHeadingProps) {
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
            backgroundColor: "#401222",
            boxShadow: "0 16px 30px -18px rgba(64,18,34,0.7)",
          }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
          >
            <Icon className="h-4 w-4" style={{ color: COLORS.gold }} />
          </span>
          <h2
            className="text-xl leading-none font-black tracking-tight md:text-2xl"
            style={{ color: "#ffffff", fontFamily: FONTS.heading }}
          >
            {title} <span style={{ color: COLORS.gold }}>{accent}</span>
          </h2>
        </motion.div>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        className="mx-auto mt-4 h-[2px] w-full max-w-lg origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(122,0,60,0.4), transparent)",
        }}
        aria-hidden="true"
      />
      {description && (
        <p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed"
          style={{ color: "#4a4a4a" }}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

function AwardsHero() {
  return (
    <section
      className="relative isolate overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #12000c 0%, #7A003C 52%, #3a0020 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(253,191,56,0.8) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {HERO_FLOATING.map(({ Icon, x, y, size, delay, duration }, index) => (
        <motion.div
          key={index}
          className="pointer-events-none absolute hidden sm:block"
          style={{ left: x, top: y, color: "rgba(253,191,56,0.16)" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0.35],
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

      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, transparent 30%, rgba(253,191,56,0.07) 50%, transparent 70%)",
          backgroundSize: "200% 100%",
        }}
        animate={{ backgroundPosition: ["200% 0", "-100% 0"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center text-white sm:px-6 sm:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.08] px-5 py-2.5 backdrop-blur-md"
        >
          <Trophy className="h-4 w-4" style={{ color: COLORS.gold }} />
          <span className="text-xs font-semibold tracking-widest text-white/70 uppercase">
            CRCE — Awards &amp; Recognition
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 text-4xl leading-[1.05] font-black tracking-tight md:text-6xl"
          style={{ fontFamily: FONTS.heading }}
        >
          Awards &amp; <span style={{ color: COLORS.gold }}>Honours</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          Recognition earned by CRCE researchers for scholarship on refugee
          entrepreneurship, institutional change, and community-oriented
          incubation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto mt-9 h-px w-28 origin-center rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
          }}
          aria-hidden="true"
        />

        <motion.ul
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
          }}
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {HIGHLIGHTS.map((item) => (
            <motion.li
              key={item}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{
                border: "1px solid rgba(253,191,56,0.25)",
                backgroundColor: "rgba(253,191,56,0.08)",
                color: "rgba(253,191,56,0.9)",
              }}
            >
              {item}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div
        className="absolute right-0 bottom-0 left-0 h-1"
        style={{ backgroundColor: COLORS.gold }}
        aria-hidden="true"
      />
    </section>
  )
}

type AwardCardProps = { award: AwardItem; icon: IconType; featured?: boolean }

function AwardCard({ award, icon: Icon, featured = false }: AwardCardProps) {
  return (
    <motion.li
      variants={fadeUpCard}
      whileHover={liftHover}
      transition={{ duration: 0.4, ease: EASE }}
      className={`group relative flex h-full items-start gap-5 overflow-hidden rounded-2xl border bg-[#5A0730] p-8 sm:p-9 ${
        featured ? "md:col-span-2" : ""
      }`}
      style={cardRest()}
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

      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        style={{
          background: "rgba(255,255,255,0.1)",
          boxShadow: "inset 0 0 0 1px rgba(253,191,56,0.4)",
        }}
        aria-hidden="true"
      >
        <Icon
          className="h-5 w-5"
          strokeWidth={2.2}
          style={{ color: COLORS.gold }}
        />
      </span>

      <div className="relative min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span
            className="rounded-full px-3 py-1 text-[10px] leading-relaxed font-bold uppercase"
            style={{
              backgroundColor: "rgba(253,191,56,0.1)",
              border: "1px solid rgba(253,191,56,0.3)",
              color: COLORS.gold,
              letterSpacing: "0.16em",
            }}
          >
            {award.organization}
          </span>
          {award.year && (
            <span
              className="inline-flex items-center rounded-full px-3.5 py-1 text-sm font-black tracking-[0.08em]"
              style={{
                backgroundColor: COLORS.gold,
                color: COLORS.maroonDeep,
                fontFamily: FONTS.heading,
                boxShadow:
                  "0 2px 10px -2px rgba(253,191,56,0.75), inset 0 0 0 1px rgba(253,191,56,0.6)",
              }}
            >
              {award.year}
            </span>
          )}
        </div>

        <h3
          className={`mt-3 leading-snug font-black ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}
          style={{ color: "#ffffff", fontFamily: FONTS.heading }}
        >
          {award.title}
        </h3>

        <p
          className="mt-3 border-l-2 pl-3 text-sm leading-relaxed"
          style={{
            borderLeftColor: "rgba(253,191,56,0.7)",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          {award.paperLead}{" "}
          <em style={{ color: "rgba(255,255,255,0.9)" }}>{award.paper}</em>
        </p>
      </div>
    </motion.li>
  )
}

function AwardsList() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(122,0,60,0.2), transparent)",
        }}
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
          icon={Trophy}
          title="Honours"
          accent="& Distinctions"
          description="CRCE research on refugee entrepreneurship, institutional change, and community-oriented incubation has been recognized by leading scholarly associations."
        />

        <motion.ul
          variants={staggerCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-x-8 gap-y-8 md:grid-cols-2"
        >
          {AWARDS.map((award, index) => (
            <AwardCard
              key={award.title}
              award={award}
              icon={CARD_ICONS[index] ?? Trophy}
              featured={index === 0}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function ConferencePresentations() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-28"
      style={{ backgroundColor: COLORS.beige }}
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
        className="pointer-events-none absolute top-10 -right-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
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
          accent="Presentations"
          description="Recent scholarship presented to peers at the Administrative Sciences Association of Canada."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
          className="mt-8 flex justify-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-[11px] font-bold tracking-[0.16em] uppercase"
            style={{
              border: "1px solid rgba(122,0,60,0.15)",
              color: COLORS.maroon,
              boxShadow: SHADOW_CARD,
            }}
          >
            <MapPin className="h-3.5 w-3.5" style={{ color: COLORS.gold }} />
            {CONFERENCE.name} · {CONFERENCE.location} · {CONFERENCE.date}
          </span>
        </motion.div>

        <motion.ul
          variants={staggerCards}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          {CONFERENCE.papers.map((paper, index) => (
            <motion.li
              key={paper}
              variants={fadeUpCard}
              whileHover={liftHover}
              transition={{ duration: 0.4, ease: EASE }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#5A0730] p-8 sm:p-9"
              style={cardRest()}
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
              <p
                className="mt-4 inline-flex w-fit items-center rounded-full px-3.5 py-1 text-[10px] font-bold uppercase"
                style={{
                  border: "1px solid rgba(253,191,56,0.3)",
                  backgroundColor: "rgba(253,191,56,0.1)",
                  color: COLORS.gold,
                  letterSpacing: "0.16em",
                }}
              >
                Paper presented
              </p>
              <h3
                className="mt-2.5 text-lg leading-snug font-bold"
                style={{ color: "#ffffff", fontFamily: FONTS.heading }}
              >
                {paper}
              </h3>

              <p
                className="mt-auto flex items-center gap-2 pt-5 text-sm"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                <MapPin
                  className="h-3.5 w-3.5"
                  style={{ color: COLORS.gold }}
                />
                {CONFERENCE.name} · {CONFERENCE.location} · {CONFERENCE.date}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function AwardsCta() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-20"
      style={{
        background: "linear-gradient(135deg, #7A003C 0%, #4a0024 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(253,191,56,1) 1px, transparent 1px), linear-gradient(90deg, rgba(253,191,56,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          className="text-3xl font-black text-white sm:text-4xl"
          style={{ fontFamily: FONTS.heading }}
        >
          Recognition built on research
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
          Every distinction above began as a paper. Explore the research behind
          it.
        </p>
        <motion.div whileHover={{ scale: 1.03 }} className="mt-8 inline-block">
          <a
            href="/publications"
            className="group inline-flex items-center gap-2 rounded-xl px-7 py-4 text-sm font-bold"
            style={{ backgroundColor: COLORS.gold, color: COLORS.maroonDeep }}
          >
            Explore our publications
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </Reveal>
    </section>
  )
}

export default function AwardsPage() {
  return (
    <div style={{ backgroundColor: COLORS.cream, fontFamily: FONTS.body }}>
      <AwardsHero />
      <AwardsList />
      <ConferencePresentations />
      <AwardsCta />
    </div>
  )
}
