"use client";

import { useLayerMotion } from "@/hooks/useLayerMotion";
import Image from "next/image";
import {
  ChartNoAxesCombined,
  ShoppingCart,
  Globe,
  MessagesSquare,
  ChartPie,
  Layers,
  Package,
  CheckCheck,
} from "lucide-react";
import type { WorkProject } from "@/data/work";

export const marks = [ChartNoAxesCombined, ShoppingCart, Globe, MessagesSquare];
export function Display({
  project,
  index,
  slides,
}: {
  project: WorkProject;
  index: number;
  slides?: WorkProject[];
}) {
  const ref = useLayerMotion("project");
  const Mark = marks[index];
  const Secondary = [ChartPie, Package, Layers, CheckCheck][index];
  return (
    <div ref={ref} className="stage">
      <div className="metal" />
      <div className="glass" aria-hidden>
        <Mark />
        <span />
        <Secondary />
      </div>
      <div className="screen">
        {(slides ?? [project]).map((slide) => (
          <Image
            key={slide.slug}
            src={slide.image!}
            alt={slide.name + " homepage"}
            aria-hidden={slide.slug !== project.slug}
            width={1440}
            height={900}
            unoptimized
            loading="eager"
          />
        ))}
      </div>
    </div>
  );
}
