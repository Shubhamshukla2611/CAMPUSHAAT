import type { JSX } from "react";
import { Reveal } from "./reveal";

/**
 * TrustStrip — the four-up feature band under the hero.
 *
 * A flat sage rounded band rather than the white `PixelPanel` card
 * this used earlier, and each cell is icon-beside-text rather than
 * icon-above-text — both redrawn to match the reference this page was
 * rebuilt against. Content is unchanged: the same four items, titles
 * and descriptions as before.
 */
type TrustItem = {
  title: string;
  description: string;
  icon: () => JSX.Element;
};

function IconShieldCheck() {
  return (
    <path
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  );
}

function IconLock() {
  return (
    <path
      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  );
}

function IconChat() {
  return (
    <path
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  );
}

function IconArchive() {
  return (
    <path
      d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  );
}

const trustItems: readonly TrustItem[] = [
  {
    title: "College Verified",
    description: "Only students from verified colleges",
    icon: IconShieldCheck,
  },
  {
    title: "Safe & Trusted",
    description: "Community guidelines and reporting",
    icon: IconLock,
  },
  {
    title: "Direct Communication",
    description: "Chat directly with sellers",
    icon: IconChat,
  },
  {
    title: "No Delivery",
    description: "Meet and exchange within campus",
    icon: IconArchive,
  },
];

export function TrustStrip() {
  return (
    <section
      className="relative z-20 mx-auto max-w-[1400px] px-4 pb-16 pt-8 lg:px-8"
      aria-label="Why students use CampusHaat"
    >
      <Reveal>
        <div className="rounded-3xl bg-[var(--lp-disc)] p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--lp-card)] text-[var(--lp-olive)]">
                    <svg
                      aria-hidden="true"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <Icon />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--lp-ink)]">{item.title}</h3>
                    <p className="text-[13px] font-medium leading-snug text-[var(--lp-body)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
