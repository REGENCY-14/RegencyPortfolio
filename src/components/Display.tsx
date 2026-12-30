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
}: {
  project: WorkProject;
  index: number;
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
        <Image
          src={project.image!}
          alt={project.name + " homepage"}
          width={1440}
          height={900}
          unoptimized
          loading="eager"
        />
      </div>
    </div>
  );
}
