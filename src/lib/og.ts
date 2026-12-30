/**
 * Per-page Open Graph card definitions.
 * Keys: home, services, locations, resources, about, contact, faq,
 *   service-{slug}, city-{slug}, cityservice-{city}-{service}, guide-{slug}
 */
import {
  getService,
  getCity,
  getArticle,
  cityLabel,
  allStateInfos,
  indexableUrlsSafe,
} from "./og-data";

export interface OgCard {
  eyebrow: string;
  title: string;
  area: string;
}

export function ogCardFor(key: string): OgCard {
  const fallback: OgCard = {
    eyebrow: "Flood Damages Experts",
    title: "Houston Water Damage Restoration",
    area: "Greater Houston, TX",
  };
  if (key === "home") return fallback;
  if (key === "services")
    return { eyebrow: "Flood Damages Experts", title: "Restoration Services", area: "Greater Houston, TX" };
  if (key === "locations")
    return { eyebrow: "Flood Damages Experts", title: "Service Areas", area: "16 Greater Houston cities" };
  if (key === "resources")
    return { eyebrow: "Flood Damages Experts", title: "Restoration Guides", area: "Plain-English how-tos" };
  if (key === "about")
    return { eyebrow: "Flood Damages Experts", title: "How Flood Damages Experts Works", area: "Greater Houston, TX" };
  if (key === "contact")
    return { eyebrow: "Flood Damages Experts", title: "Request Fast Help", area: "Greater Houston, TX" };
  if (key === "faq")
    return { eyebrow: "Flood Damages Experts", title: "Common Questions", area: "Flood Damages Experts" };

  if (key.startsWith("service-")) {
    const s = getService(key.slice(8));
    if (s) return { eyebrow: "Restoration Service", title: s.name, area: "Greater Houston, TX" };
  }
  if (key.startsWith("cityservice-")) {
    const rest = key.slice(12).split("-");
    // cityservice-{city}-{service}: service slug is last segment group; find by trying splits
    for (let i = 1; i < rest.length; i++) {
      const citySlug = rest.slice(0, i).join("-");
      const serviceSlug = rest.slice(i).join("-");
      const c = getCity(citySlug);
      const s = getService(serviceSlug);
      if (c && s)
        return { eyebrow: cityLabel(c), title: s.name, area: "Fast emergency response" };
    }
  }
  if (key === "city-bulk")
    return { eyebrow: "Water Damage Restoration", title: "Flood Damages Experts", area: "600+ Texas cities" };
  if (key.startsWith("state-")) {
    const s = allStateInfos.find((i) => i.slug === key.slice(6));
    if (s) return { eyebrow: "Water Damage Restoration", title: `Water Damage Restoration in ${s.name}`, area: "Flood Damages Experts" };
  }
  if (key.startsWith("city-")) {
    const c = getCity(key.slice(5));
    if (c) return { eyebrow: "Water Damage Restoration", title: cityLabel(c), area: `${c.areas.length} neighborhoods covered` };
  }
  if (key.startsWith("guide-")) {
    const a = getArticle(key.slice(6));
    if (a) return { eyebrow: a.category, title: a.title, area: "Flood Damages Experts guides" };
  }
  return fallback;
}

/** All OG keys for static generation. */
export function allOgKeys(): string[] {
  return indexableUrlsSafe();
}
