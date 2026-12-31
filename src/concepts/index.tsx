"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { IndustryKey } from "@/lib/industries";
import type { ConceptProps } from "./shared";

const load = {
  law: () => import("./Law"),
  renovation: () => import("./Renovation"),
  plumbing: () => import("./Plumbing"),
  electrical: () => import("./Electrical"),
  hvac: () => import("./Hvac"),
  landscaping: () => import("./Landscaping"),
  dental: () => import("./Dental"),
  medspa: () => import("./Medspa"),
  restaurant: () => import("./Restaurant"),
  tech: () => import("./Tech"),
  auto: () => import("./Auto"),
};

const VIEWS: Record<IndustryKey, ComponentType<ConceptProps>> = {
  law: dynamic(load.law),
  renovation: dynamic(load.renovation),
  plumbing: dynamic(load.plumbing),
  electrical: dynamic(load.electrical),
  hvac: dynamic(load.hvac),
  landscaping: dynamic(load.landscaping),
  dental: dynamic(load.dental),
  medspa: dynamic(load.medspa),
  restaurant: dynamic(load.restaurant),
  tech: dynamic(load.tech),
  auto: dynamic(load.auto),
};

export const loadConcept = (key: IndustryKey) => void load[key]();

export function Concept({ id, ...props }: ConceptProps & { id: IndustryKey }) {
  const View = VIEWS[id];
  return <View {...props} />;
}
