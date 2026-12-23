import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const images = [
  "/img/portrait-awards-wall.webp",
  "/img/hero-cutout.webp",
  "/img/profile.webp",
  "/img/consult.webp",
  "/img/microscope.webp",
  "/img/hands.webp",
  "/img/speaking.webp",
  "/img/hof-2022.webp",
  "/img/kalam.webp",
  "/img/pratibha.webp",
  "/img/achievers-2015.webp",
].map(absoluteUrl);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images,
    },
  ];
}
