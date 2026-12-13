
import { motion } from "motion/react";
import { SectionHeading } from "../ui/SectionHeading";
import { speakerCategories } from "../../data/speakers";

function getInitials(name) {
  const clean = name.replace(/\[.*?\]/g, "").trim();

  return (
    clean
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "?"
  );
}

function SpeakerCard({ speaker, index }) {
  const initials = getInitials(speaker.name);
  const isPlaceholder = speaker.name.includes("[");

  return (
    <motion.article
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2 },
      }}
      className="group relative w-full"
    >
      <div
        className="relative flex min-h-[130px] w-full items-center gap-4 overflow-hidden rounded-xl border p-4 sm:gap-5 sm:p-5"
        style={{
          background: "linear-gradient(110deg, #ffffff 0%, #FEF7E6 100%)",
          borderColor: "rgba(31, 53, 137, 0.13)",
          boxShadow: "0 6px 20px rgba(31, 53, 137, 0.06)",
        }}
      >
        {/* Left Accent */}
        <div
          className="absolute left-0 top-0 h-full w-1"
          style={{
            background: "linear-gradient(180deg, #1F3589, #E5A82B)",
          }}
        />

        {/* Speaker Photo */}
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ type: "spring", stiffness: 250, damping: 15 }}
          className="ml-1 h-16 w-16 shrink-0 sm:h-20 sm:w-20"
        >
          <div
            className="h-full w-full overflow-hidden rounded-full border-[3px] p-1"
            style={{
              borderColor: "#E5A82B",
              background: "#ffffff",
              boxShadow: "0 0 0 4px rgba(229, 168, 43, 0.10)",
            }}
          >
            <div className="h-full w-full overflow-hidden rounded-full">
              {speaker.photo ? (
                <img
                  src={speaker.photo}
                  alt={speaker.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center text-xl font-bold text-white sm:text-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, #1F3589 0%, #15265F 100%)",
                  }}
                >
                  {initials}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Speaker Information */}
        <div className="min-w-0 flex-1 py-1 pr-5">
          <span
            className="mb-2 inline-block rounded-full border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider"
            style={{
              color: "#9A6A08",
              background: "rgba(229, 168, 43, 0.10)",
              borderColor: "rgba(229, 168, 43, 0.30)",
            }}
          >
            {speaker.role}
          </span>

          <h3
            className={`text-sm font-bold leading-snug sm:text-base lg:text-lg ${
              isPlaceholder ? "italic" : ""
            }`}
            style={{
              fontFamily: "var(--font-serif)",
              color: isPlaceholder ? "#8B8B8B" : "#1F3589",
            }}
          >
            {speaker.name}
          </h3>

          <p
            className="mt-1 text-[11px] leading-relaxed sm:text-xs lg:text-sm"
            style={{ color: "rgba(31, 53, 137, 0.68)" }}
          >
            {speaker.affiliation}
          </p>
        </div>

        {/* Speaker Number */}
        <span
          className="absolute right-3 top-3 text-[9px] font-bold tracking-wider"
          style={{ color: "rgba(31, 53, 137, 0.35)" }}
        >
          SPEAKER {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </motion.article>
  );
}

export function Speakers() {
  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className="relative isolate overflow-hidden px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-10 xl:px-12"
      style={{ background: "var(--color-white)" }}
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#1F3589]/5 blur-[110px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#E5A82B]/10 blur-[110px]" />

      {/* Main Container */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 lg:gap-12">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full text-center"
        >
          <SectionHeading
            title="Distinguished guests & speakers"
            subtitle="Details to be announced. Check back soon."
            id="speakers-heading"
          />

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mx-auto mt-4 h-[3px] rounded-full"
            style={{
              background: "linear-gradient(90deg, #1F3589, #E5A82B)",
              boxShadow: "0 0 15px rgba(229, 168, 43, 0.25)",
            }}
          />
        </motion.div>

        {/* Speaker Categories */}
        <div className="flex w-full flex-col gap-10 lg:gap-12">
          {speakerCategories.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="w-full"
            >
              {/* Category Heading */}
              <div className="mb-6 flex flex-col items-center">
                <span
                  className="mb-2 text-[9px] font-bold uppercase tracking-[0.3em]"
                  style={{ color: "#B8860B" }}
                >
                  IC-BD 2027
                </span>

                <h2
                  className="text-center text-lg font-bold md:text-xl"
                  style={{
                    color: "#1F3589",
                    fontFamily: "var(--font-serif)",
                  }}
                >
                  {group.category}
                </h2>

                <div
                  className="mt-3 h-px w-20"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #E5A82B, transparent)",
                  }}
                />
              </div>

              {/* Speaker Cards */}
              <div
                className={`grid w-full grid-cols-1 gap-4 lg:gap-5 ${
                  group.speakers.length === 1
                    ? "mx-auto max-w-3xl"
                    : "lg:grid-cols-2"
                }`}
              >
                {group.speakers.map((speaker, index) => (
                  <SpeakerCard
                    key={speaker.id}
                    speaker={speaker}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Speakers;
