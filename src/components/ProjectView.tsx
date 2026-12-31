"use client";

import { useState } from "react";
import { CodeXml, ScanLine } from "lucide-react";
import type { WorkProject } from "@/data/work";
import { DetailChecklist } from "@/components/ui/DetailChecklist";
import styles from "./Experience.module.css";

const perspectives: Record<
  string,
  { build: string; qa: string; scenarios: string[] }
> = {
  aurex: {
    build:
      "I built a Next.js dashboard around custom charts. The challenge was keeping real-time portfolio data readable as the screen shrank from desktop to phone.",
    qa: "I manually tested the charts, dashboard and responsive breakpoints. A chart can render correctly and still give an investor the wrong impression.",
    scenarios: [
      "Compare a plotted value with the corresponding portfolio figure.",
      "Resize the dashboard and check that labels remain legible.",
      "Check that the latest balance and chart agree after an update.",
    ],
  },
  mukalim: {
    build:
      "I connected a headless storefront to a warehouse inventory console. Both views needed to agree on available stock as orders came in.",
    qa: "I manually checked category browsing, stock synchronization and checkout. The last available item is a useful boundary case.",
    scenarios: [
      "Buy the final unit and check that the storefront reflects the change.",
      "Attempt another purchase after stock reaches zero.",
      "Compare the inventory console with the storefront after a stock adjustment.",
    ],
  },
  bismuth: {
    build:
      "I translated the Figma designs into a responsive Next.js site. I kept the consultation booking flow easy to find and optimized the image-heavy landing page.",
    qa: "I tested the booking flow and responsive layouts manually, including the path from the marketing page to the consultation form.",
    scenarios: [
      "Open the consultation form from the main call to action.",
      "Submit incomplete details and check that the missing fields are identified.",
      "Check that the mobile keyboard leaves the next action reachable.",
    ],
  },
  biizz: {
    build:
      "My role was QA. From a developer’s perspective, the important connections are between the merchant dashboard, storefront, WhatsApp assistant and payment providers.",
    qa: "I tested merchant setup, order management, WhatsApp recommendations and Paystack and Junipay payments. I reported defects and followed them through resolution.",
    scenarios: [
      "Compare a merchant’s published products with the storefront.",
      "Check the order status after a declined payment and a retry.",
      "Compare a WhatsApp recommendation with the merchant’s available products.",
    ],
  },
};

export function ProjectView({ project }: { project: WorkProject }) {
  const [qa, setQA] = useState(project.slug === "biizz");
  const info = perspectives[project.slug];
  const productOnly = project.slug === "biizz";
  if (!info) return <p>{project.overview}</p>;
  return (
    <div className={styles.view} id="perspectives">
      <div
        className={styles.modes}
        role="group"
        aria-label="Project perspective"
      >
        <button aria-pressed={!qa} onClick={() => setQA(false)}>
          <CodeXml size={18} />
          Developer
        </button>
        <button aria-pressed={qa} onClick={() => setQA(true)}>
          <ScanLine size={18} />
          QA
        </button>
      </div>
      <div aria-live="polite">
        <div key={String(qa)} className={styles.content}>
          <h2>
            {qa
              ? "What I tested"
              : productOnly
                ? "How the product works"
                : "What I built"}
          </h2>
          <p>{qa ? info.qa : info.build}</p>
          <h3>
            {qa
              ? "Example test scenarios"
              : productOnly
                ? "Product flow"
                : "Implementation"}
          </h3>
          <DetailChecklist
            items={
              qa
                ? info.scenarios
                : productOnly
                  ? [
                      "A merchant publishes a storefront and manages orders in the dashboard.",
                      "The WhatsApp assistant recommends products and collects payments.",
                      "Payment status feeds back into the order workflow.",
                    ]
                  : project.highlights.filter(
                      (text) => !text.startsWith("Manually tested"),
                    )
            }
          />
        </div>
      </div>
    </div>
  );
}
