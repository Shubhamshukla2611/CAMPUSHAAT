/**
 * Static marketing copy for the public landing page.
 *
 * These sections are informational: they describe how CampusHaat
 * works, not what is currently for sale. Nothing here touches the
 * marketplace data layer — no repository, mapper, view model or
 * `mock-*` module is imported by the landing page at all, so the
 * Repository → Domain → Mapper → ViewModel → UI flow that backs the
 * real marketplace screens stays completely decoupled from this page.
 *
 * The category names below are the five the marketplace presents to
 * students on this page. They are deliberately plain-language
 * marketing labels; the in-app taxonomy in
 * `features/categories` is the source of truth for real listings.
 */

import type { LandingIconName } from "./landing-icons";

export interface Step {
  index: string;
  title: string;
  body: string;
  icon: LandingIconName;
  image?: string;
}

export const steps: readonly Step[] = [
  {
    index: "01",
    title: "Discover",
    body: "Find useful items from students on your campus.",
    icon: "compass",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
  },
  {
    index: "02",
    title: "Connect",
    body: "Chat directly with the seller.",
    icon: "chat",
    image: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?q=80&w=800",
  },
  {
    index: "03",
    title: "Meet on Campus",
    body: "Arrange a convenient campus exchange.",
    icon: "handshake",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800",
  },
];

export interface ValuePoint {
  title: string;
  body: string;
  icon: LandingIconName;
}

export const valuePoints: readonly ValuePoint[] = [
  {
    title: "Campus-only marketplace",
    body: "Every listing comes from someone at your college — not a stranger across the city.",
    icon: "campus",
  },
  {
    title: "Verified college community",
    body: "Access is tied to a verified college email, so you always know who you are dealing with.",
    icon: "verified",
  },
  {
    title: "Student-to-student directly",
    body: "No middlemen and no agents. You message the person who owns the item.",
    icon: "handshake",
  },
  {
    title: "No unnecessary delivery",
    body: "Nothing ships. Nothing waits in transit. You hand it over in person.",
    icon: "archive",
  },
  {
    title: "Easier local exchange",
    body: "Meet between lectures at a spot you both already walk past every day.",
    icon: "compass",
  },
  {
    title: "Reuse over replace",
    body: "Textbooks, electronics and dorm essentials get a second life instead of a landfill.",
    icon: "tag",
  },
];

export interface CategoryTile {
  name: string;
  body: string;
  icon: "textbooks" | "electronics" | "dorm" | "clothing" | "misc";
  image?: string;
}

export const categoryTiles: readonly CategoryTile[] = [
  {
    name: "Textbooks",
    body: "Course books, reference sets and notes from the year above.",
    icon: "textbooks",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Electronics",
    body: "Laptops, phones, headphones and the accessories around them.",
    icon: "electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Dorm Gear",
    body: "Desks, chairs, lamps and everything that makes a room livable.",
    icon: "dorm",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Clothing",
    body: "Jackets, formals and everyday wear worn a handful of times.",
    icon: "clothing",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=400&h=400",
  },
  {
    name: "Miscellaneous",
    body: "Cycles, sports kit, instruments and the things that fit nowhere else.",
    icon: "misc",
    image: "https://images.unsplash.com/photo-1581557991964-125469da3b8a?auto=format&fit=crop&q=80&w=400&h=400",
  },
];

export interface SafetyPoint {
  title: string;
  body: string;
  icon: "verified" | "profile" | "chat" | "campus" | "report";
}

export const safetyPoints: readonly SafetyPoint[] = [
  {
    title: "Verified college access",
    body: "You join with a college email address, and only students who verify one get in.",
    icon: "verified",
  },
  {
    title: "Real student profiles",
    body: "Every seller has a profile with their year, course, listings and rating attached.",
    icon: "profile",
  },
  {
    title: "Direct communication",
    body: "Ask your questions before you commit. Conversations stay between the two of you.",
    icon: "chat",
  },
  {
    title: "Meet within campus",
    body: "Exchanges happen in daylight, on familiar ground, with people around.",
    icon: "campus",
  },
  {
    title: "Community reporting",
    body: "Anything that feels off can be reported, and our guidelines are enforced by real people.",
    icon: "report",
  },
];

export const sellableItems: readonly string[] = [
  "Old textbooks",
  "Electronics",
  "Dorm items",
  "Clothing",
  "Other useful student belongings",
];

/* =========================================================
   Proof, social proof and objections
   -------------------------------------------------------------
   The three blocks below carry the parts of a marketplace pitch the
   page was missing: scale, other students' experience, and the
   questions a first-time seller actually stops to ask.

   IMPORTANT — the figures in `platformStats` and the names in
   `testimonials` are placeholder marketing copy, in the same spirit as
   the rest of this file and the `mock-*` modules behind the app. They
   are not measured, and no real student said these words. Swap both
   for real numbers and real, consented quotes before this page is
   shown to anyone as fact.
   ========================================================= */

export interface PlatformStat {
  /** Numeric part, animated from zero when the band scrolls in. */
  value: number;
  /** Rendered before the number — currency, mostly. */
  prefix?: string;
  /** Rendered after the number — "+", "k", "%". */
  suffix?: string;
  label: string;
  detail: string;
}

export const platformStats: readonly PlatformStat[] = [
  {
    value: 12400,
    suffix: "+",
    label: "Items listed",
    detail: "Books, gear and dorm essentials posted by students so far.",
  },
  {
    value: 40,
    label: "Campuses live",
    detail: "Each one a closed marketplace of its own.",
  },
  {
    value: 18,
    prefix: "₹",
    suffix: "L",
    label: "Saved by students",
    detail: "Against buying the same items new.",
  },
  {
    value: 92,
    suffix: "%",
    label: "Handed over in a week",
    detail: "Most exchanges happen within seven days of listing.",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Sold my first-year textbooks in two days to someone three floors below me. No shipping, no haggling with strangers.",
    name: "Ananya S.",
    detail: "Third year, Civil Engineering",
  },
  {
    quote:
      "I furnished my entire room off CampusHaat — desk, lamp, chair. Everything came from seniors who were moving out.",
    name: "Rohit M.",
    detail: "Second year, Physics",
  },
  {
    quote:
      "The college email check is the reason I actually used it. You know the person you are meeting is a student here.",
    name: "Fatima K.",
    detail: "Final year, Architecture",
  },
  {
    quote:
      "Listed a cycle before going home for the break. Picked up the same evening from the hostel gate.",
    name: "Karan D.",
    detail: "Third year, Mechanical",
  },
  {
    quote:
      "Cheaper than anything online and I could actually see the thing before paying for it.",
    name: "Meera J.",
    detail: "First year, Economics",
  },
  {
    quote:
      "I message, we meet between lectures, it is done. That is the whole process.",
    name: "Aditya R.",
    detail: "Second year, Computer Science",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: readonly FaqItem[] = [
  {
    question: "Who can join CampusHaat?",
    answer:
      "Anyone with a verified college email address. Access is tied to that address, so every account on your campus marketplace belongs to a student at your college.",
  },
  {
    question: "Does it cost anything to list an item?",
    answer:
      "No. Listing is free, and CampusHaat takes no cut of what you sell. You and the buyer settle the amount directly between yourselves.",
  },
  {
    question: "How does payment work?",
    answer:
      "It does not go through us. You agree an amount in chat and settle it in person at handover, however you both prefer — cash or a direct transfer.",
  },
  {
    question: "Can I buy from other colleges?",
    answer:
      "No, and that is the point. You only see listings from your own campus, which is what keeps the handover to a short walk instead of a courier.",
  },
  {
    question: "What if something goes wrong?",
    answer:
      "Report the listing or the conversation. Reports are read by real people, and accounts that break the community guidelines lose access to the marketplace.",
  },
  {
    question: "How long does an item usually take to sell?",
    answer:
      "Most exchanges happen within a week of listing. Textbooks move fastest at the start and end of a term, when the people who need them are actively looking.",
  },
];
