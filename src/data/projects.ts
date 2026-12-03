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
    summary: "Construct a modular hexagonal fortress against escalating waves of enemy formations. Built on a custom native Rust engine, The Grid pairs tactical tower defense and roguelite buildcraft across a 100-level Campaign, endless Gauntlet, Weekly Challenges, and Arcade modes.",
    lede: "Command an expandable hexagonal fortress where every tile placement shapes your firing lanes, defense network, and survival. The Grid blends precision tower defense with roguelite buildcraft across mobile and desktop.",
    description: [
      "Assemble and fortify modular hex strongholds with seven specialized weapon and utility systems: Cannon, Laser, Missile, Repulsor, Shield, Radar, and Reinforcer. Combine run-defining Relic synergies with permanent Hex Grid meta-progression to evolve your doctrine between engagements.",
      "Fight through a 100-level Campaign, test your endurance in the endless Gauntlet, compete on seeded Weekly Challenges, or sharpen rapid adaptation in Last Stand and Breach Arcade modes.",
      "Engineered from the ground up on a custom native Rust engine for crisp frame pacing and responsive play across iPhone, iPad, Android, and Steam.",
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
