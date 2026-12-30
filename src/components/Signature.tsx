"use client";

import { useLayerMotion } from "@/hooks/useLayerMotion";
import { CircleCheck, CodeXml } from "lucide-react";

export function Signature() {
  const ref = useLayerMotion("hero");

  return (
    <div ref={ref} className="signature" aria-hidden="true">
      <div className="alloy" />
      <div className="sapphire" />
      <div className="lens">
        <CodeXml />
        <i>
          O<span>Z</span>
        </i>
        <CircleCheck />
      </div>
    </div>
  );
}
