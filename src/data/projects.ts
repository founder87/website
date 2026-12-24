import { defineProjects } from "../lib/content.mjs";

export type ProjectImage = {
  src: string; alt: string; width: number; height: number; caption?: string;
};
export type Project = {
  slug: string;
  title: string;
  workingTitle: boolean;
  status: "In development" | "Upcoming" | "Coming soon" | "Available now";
  tone: "ochre" | "slate" | "clay" | "emerald";
  summary?: string;
  lede?: string;
  description?: string[];
  platforms?: string[];
  release?: string;
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  trailer?: { label: string; href: string };
  links?: { label: string; href: string }[];
};

// Order controls the homepage and project cards.
// Only add announced facts. Artwork, media, platforms, and links are optional.
export const projects: Project[] = defineProjects([
  {
    slug: "the-grid", title: "The Grid", workingTitle: false,
    status: "Coming soon", tone: "slate",
    platforms: ["iOS", "iPadOS", "Android", "Steam"],
    summary: "Defend one fortress at the center of an expanding energy grid. Built on a custom native Rust engine, The Grid pairs 47 weapons and support systems with 52 transformative relics across a 100-level Campaign, 102 Arcade maps, endless Gauntlet, and Weekly Challenges, playable 100% offline.",
    lede: "Arm 7 weapon slots from 47 weapons and support systems, stack up to 3 of 52 relics per weapon to reshape how they fire, and hold off thousands of enemies in real time across mobile and desktop.",
    description: [
      "Build your fortress doctrine across seven specialized families: Cannon, Laser, Missile, Repulsor, Shield, Radar, and Citadel. Socket up to three relics into each weapon to chain ricochets with webbing, split laser grids, knock back swarms, reflect incoming fire, or link sentient orbs into electric fences, and unlock 6 geometric shapes for your grid and shield from a circle to a star.",
      "Battle 75+ enemy types and towering bosses across a 100-level Campaign (up to 500 waves per level), build a 9-turret defensive wall in 52 Last Stand challenges, defend winding routes across 50 Breach maps, and compete on global Monday Weekly Challenges and the endless Gauntlet with 60 achievements.",
      "Engineered from the ground up on a custom native Rust engine for high frame rates even with thousands of active enemies. Play every mode 100% offline in 23 languages, with optional player-initiated rewarded ads and a permanent Ad-Free Pass on mobile, and a complete ad-free, zero-microtransaction edition on Steam.",
    ],
    // Uncomment as channels and storefront pages go live:
    // trailer: { label: "Watch Trailer", href: "https://www.youtube.com/watch?v=..." },
    // links: [
    //   { label: "App Store", href: "https://apps.apple.com/..." },
    //   { label: "Google Play", href: "https://play.google.com/..." },
    //   { label: "Wishlist on Steam", href: "https://store.steampowered.com/app/..." },
    // ],
  },
  {
    slug: "bastion", title: "Bastion", workingTitle: true,
    status: "In development", tone: "ochre",
    summary: "A medieval fortification and siegecraft project built on custom simulation technology.",
  },
  {
    slug: "cubes", title: "Cubes", workingTitle: true,
    status: "Upcoming", tone: "clay",
  },
  {
    slug: "horizon", title: "Horizon", workingTitle: true,
    status: "Upcoming", tone: "emerald",
  },
]);
