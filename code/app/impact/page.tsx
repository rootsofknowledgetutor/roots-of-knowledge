import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Our Impact — Roots of Knowledge Tutoring",
  description:
    "See how Roots of Knowledge Tutoring is helping K–5 readers grow across Los Angeles County. Impact stories and results are on the way — reach out to learn more.",
};

const lora = "var(--font-lora), Georgia, serif";

// Real testimonials supplied by the owner. These are people's own words, so
// don't paraphrase them. Add new ones to this list.
const testimonials = [
  {
    quote:
      "One of Ms. Carol’s greatest strengths is her ability to recognize that every child learns differently. Rather than using a one-size-fits-all approach, she takes the time to identify each student’s individual strengths, areas for improvement, and unique learning style. She then develops personalized strategies and lesson plans designed to help each child reach their full academic potential.",
    name: "Christina White",
  },
  {
    quote:
      "Ms. Bluee created a supportive and encouraging learning environment and genuinely cared about my daughter’s success. She made a meaningful impact on my daughter’s learning experience, and I would love for her to continue tutoring my daughter in the future.",
    name: "LaJuana Ducan",
  },
];

// Still built on the contact-first placeholder (2026-07-12), now with
// testimonials (2027-01-01), until there is enough for a full Impact page.
export default function Impact() {
  return (
    <PlaceholderPage
      eyebrowText="Our Impact"
      title="Young readers, growing every week"
      blurb="We're gathering the stories, results, and milestones from our students and families to share here. The best way to see our impact right now? Ask us about it."
      contactPrompt="We're happy to share what's happening in our tutoring sessions and how children are progressing."
      emailSubject="Impact inquiry — Roots of Knowledge Tutoring"
    >
      {/* ============ TESTIMONIALS ============ */}
      <section style={{ background: "var(--color-rokt-light)", padding: "3.5rem 2rem 0" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", display: "grid", gap: "2rem" }}>
          {testimonials.map(({ quote, name }) => (
            <figure
              key={name}
              style={{
                margin: 0,
                background: "var(--color-rokt-dark)",
                color: "var(--color-rokt-light)",
                borderRadius: "16px",
                padding: "2.75rem 2.25rem",
                boxShadow: "0 10px 26px rgba(0,0,0,0.16)",
              }}
            >
              <blockquote
                style={{ fontFamily: lora, fontSize: "1.3rem", lineHeight: 1.65, margin: 0 }}
              >
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption style={{ fontSize: "1.15rem", fontWeight: 600, marginTop: "1.5rem" }}>
                &mdash; {name}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </PlaceholderPage>
  );
}
