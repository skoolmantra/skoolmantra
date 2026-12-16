import type { Metadata } from "next";
import {
  Bell,
  Bot,
  CreditCard,
  Radio,
  Rocket,
  ShoppingCart,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Coming Soon — The Next Chapter of SkoolMantra",
  description:
    "Exciting new innovations to make your school more intelligent, connected and efficient.",
};

interface UpcomingProduct {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  imageSrc: string;
  imageAlt: string;
  imageBg: string;
}

const UPCOMING_PRODUCTS: UpcomingProduct[] = [
  {
    title: "SkoolMantra AI",
    description:
      "AI School Assistant, intelligent reports, natural-language queries, smart insights and administrative assistance.",
    icon: Bot,
    imageSrc: "/images/coming-soon-ai.jpg",
    imageAlt: "SkoolMantra AI laptop illustration",
    imageBg: "bg-[#ECF9F2]",
  },
  {
    title: "Smart RFID Student Cards",
    description:
      "Student identification, attendance tracking and smart campus access.",
    icon: CreditCard,
    imageSrc: "/images/coming-soon-rfid-card.jpg",
    imageAlt: "Smart RFID Student Cards illustration",
    imageBg: "bg-[#EFF8FB]",
  },
  {
    title: "RFID Smart Devices",
    description:
      "RFID readers, attendance terminals and access-control hardware.",
    icon: Radio,
    imageSrc: "/images/coming-soon-rfid-device.jpg",
    imageAlt: "RFID Smart Devices terminal illustration",
    imageBg: "bg-[#F3F5F8]",
  },
  {
    title: "Digital School Bell",
    description:
      "Automated period bells, custom timetables, event announcements and scheduled alerts.",
    icon: Bell,
    imageSrc: "/images/coming-soon-bell.jpg",
    imageAlt: "Digital School Bell speaker illustration",
    imageBg: "bg-[#F4F0FA]",
  },
  {
    title: "SkoolMantra School Store",
    description:
      "Online school shop for uniforms, books, stationery and other school essentials.",
    icon: ShoppingCart,
    imageSrc: "/images/coming-soon-store.jpg",
    imageAlt: "SkoolMantra School Store illustration",
    imageBg: "bg-[#FCF8EE]",
  },
];

export default function ComingSoonPage() {
  return (
    <div className="relative w-full overflow-hidden bg-white">
      <style>{`
        @keyframes comingSoonFadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .coming-soon-reveal {
          animation: comingSoonFadeUp 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .coming-soon-reveal {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Subtle Top Mint-Green Decorative Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[320px] w-[400px] rounded-full bg-[#DCF5E8]/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-[340px] w-[400px] rounded-full bg-[#D7F3E6]/70 blur-3xl"
      />

      {/* Main Centered Content */}
      <section className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-18">
        {/* Hero Header */}
        <div className="coming-soon-reveal mx-auto max-w-[780px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CBEED7] bg-[#E3F6EC] px-4 py-1.5 font-sans text-[13px] font-bold text-[#0E6A4C]">
            <Rocket className="h-3.5 w-3.5 text-[#0F9D6E]" aria-hidden="true" />
            <span>Coming Soon</span>
          </span>

          <h1 className="relative mx-auto mt-4 font-heading text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F1B1D]">
            <span className="block">The Next Chapter of</span>
            <span className="inline-block">
              <span className="text-[#0F9D6E]">SkoolMantra</span> Is on the Way.
            </span>
            {/* Playful 3 emerald spark dashes on right */}
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="hidden sm:inline-block absolute -top-1 -right-2 lg:right-6 h-8 w-8 text-[#0F9D6E]"
            >
              <path
                d="M8 18L10 6M16 20L24 11M20 26L30 24"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </h1>

          <p className="mx-auto mt-3.5 max-w-[680px] font-sans text-[15.5px] sm:text-[17px] leading-relaxed text-[#4B5563]">
            We&apos;re working on innovative solutions that go beyond school
            management — bringing smarter technology, connected experiences and
            better possibilities to every campus.
          </p>
        </div>

        {/* 5 Upcoming Product Cards in One Row on Desktop */}
        <div className="mt-9 sm:mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {UPCOMING_PRODUCTS.map((product, idx) => {
            const Icon = product.icon;
            return (
              <article
                key={product.title}
                style={{ animationDelay: `${100 + idx * 75}ms` }}
                className="coming-soon-reveal group flex h-full flex-col justify-between rounded-[22px] border border-[#E4EFE9] bg-white p-3.5 shadow-[0_8px_26px_rgba(0,42,32,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#0F9D6E]/40 hover:shadow-[0_18px_40px_rgba(0,42,32,0.1)]"
              >
                <div>
                  {/* Product Illustration */}
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden rounded-[16px] ${product.imageBg}`}
                  >
                    <img
                      src={`${product.imageSrc}?v=1`}
                      alt={product.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Title + Green Icon */}
                  <div className="mt-4 px-1.5">
                    <div className="flex items-start gap-2">
                      <Icon
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#0F9D6E]"
                        aria-hidden="true"
                      />
                      <h2 className="font-heading text-[17.5px] font-bold leading-snug tracking-[-0.015em] text-[#0F1B1D]">
                        {product.title}
                      </h2>
                    </div>

                    <p className="mt-2 font-sans text-[13px] leading-relaxed text-[#4B5563]">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Coming Soon Badge */}
                <div className="mt-5 pb-1.5 flex justify-center">
                  <span className="inline-flex items-center justify-center rounded-full border border-[#CBEED7] bg-[#E3F6EC] px-4 py-1.5 font-sans text-[12px] font-bold text-[#0E6A4C]">
                    Coming Soon
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Subtle Bottom Soft-Mint Wave */}
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none block w-full h-10 sm:h-12"
      >
        <path
          d="M0 30C260 -10 520 70 860 35C1120 10 1300 0 1440 25V80H0V30Z"
          fill="#CBEFE0"
          fillOpacity="0.6"
        />
      </svg>
    </div>
  );
}
