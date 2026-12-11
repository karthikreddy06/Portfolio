import type { MetadataRoute } from "next";
import { siteUrl } from "./data/profile";
import { projects } from "./data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl + "/" },
    { url: siteUrl + "/resume" },
    ...projects.map(({ slug }) => ({ url: siteUrl + "/projects/" + slug })),
  ];
}
