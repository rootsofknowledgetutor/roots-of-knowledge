"use client";

import { type PayMethod } from "@/components/PayIcon";
import { eyebrow as baseEyebrow } from "@/lib/typography";
import CardGiving from "./CardGiving";

/**
 * Everything below the sponsorship chooser: the "Ways to sponsor" section
 * with the credit-card button and the Venmo / Cash App / Check cards.
 *
 * Venmo and Cash App are live (owner-confirmed 2026-12-31): their cards
 * show the handle and link straight to the app.
 *
 * The credit-card button (CardGiving.tsx) links to the owner's Stripe
 * Payment Link. It was removed on 2026-12-31 and brought back on 2027-01-01,
 * when the owner supplied the link.
 */

/** A payment app that is live: shows its handle and links straight to it. */
type AppMethod = { key: PayMethod; name: string; handle: string; url: string };

const appMethods: AppMethod[] = [
  { key: "venmo", name: "Venmo", handle: "@ROKT26", url: "https://venmo.com/u/ROKT26" },
  {
    key: "cashapp",
    name: "Cash App",
    handle: "$rootsofknowledge",
    url: "https://cash.app/$rootsofknowledge",
  },
  // PayPal and Square were removed at the owner's request (2026-12-31).
  // Their icons still exist in PayIcon.tsx if they are ever wanted back.
];

const lora = "var(--font-lora), Georgia, serif";

const eyebrow: React.CSSProperties = {
  ...baseEyebrow,
  color: "var(--color-rokt-accent)",
};

const darkCard: React.CSSProperties = {
  background: "var(--color-rokt-dark)",
  color: "var(--color-rokt-light)",
  borderRadius: "16px",
  padding: "2rem 1.9rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.85rem",
};

/** Dark card in "Ways to sponsor" for a live payment app. */
function AppDetailCard({ method }: { method: AppMethod }) {
  return (
    <div style={darkCard}>
      <h3 style={{ fontFamily: lora, fontSize: "1.5rem", margin: 0, color: "var(--color-rokt-light)" }}>
        {method.name}
      </h3>
      <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.55, opacity: 0.9 }}>
        Send to:
      </p>
      <div style={{ fontSize: "1.12rem", fontWeight: 600, lineHeight: 1.3, overflowWrap: "anywhere" }}>
        {method.handle}
      </div>
      <a
        href={method.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ marginTop: "0.4rem", fontSize: "0.98rem", fontWeight: 600, color: "#e6b877" }}
      >
        Open {method.name}&nbsp;&rarr;
      </a>
    </div>
  );
}

export default function DonateMethods() {
  return (
    <>
      {/* ============ WAYS TO SPONSOR (Card + Venmo + Cash App + Check) ============ */}
      <section style={{ padding: "2.5rem 2rem 4rem" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span style={eyebrow}>Ways to sponsor</span>
            <h2
              style={{
                fontFamily: lora,
                fontSize: "2rem",
                lineHeight: 1.2,
                margin: "0.6rem 0 0",
                color: "#4a3318",
              }}
            >
              Sponsor by credit card, Venmo, Cash App, or a mailed check
            </h2>
          </div>

          <CardGiving />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))",
              gap: "1.5rem",
            }}
          >
            {appMethods.map((method) => (
              <AppDetailCard key={method.key} method={method} />
            ))}

            {/* Check by Mail */}
            <div style={darkCard}>
              <h3 style={{ fontFamily: lora, fontSize: "1.5rem", margin: 0, color: "var(--color-rokt-light)" }}>
                Check by Mail
              </h3>
              <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.55, opacity: 0.9 }}>
                Make your check payable to:
              </p>
              <div style={{ fontSize: "1.12rem", fontWeight: 600, lineHeight: 1.3 }}>
                Roots of Knowledge Tutoring
              </div>
              <p style={{ margin: "0.4rem 0 0", fontSize: "0.98rem", lineHeight: 1.55, opacity: 0.85 }}>
                Call <strong style={{ opacity: 1 }}>424-295-4020</strong>{" "}
                and we&rsquo;ll gladly share our mailing address.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
