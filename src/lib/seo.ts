import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

export interface ArticleMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

/**
 * Formats SEO metadata following:
 * - Dynamic Title: "[Article Title] | Step-by-Step Civil Engineering Guide"
 * - Concise <= 155 char meta description
 * - Self-referencing canonical URL
 */
export function buildGuideMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/canal-cross-section-diagram-bed-level-berm-side-slope.webp",
}: ArticleMetaInput): Metadata {
  const fullTitle = `${title} | Step-by-Step Civil Engineering Guide`;
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;
  const trimmedDesc =
    description.length > 155 ? `${description.slice(0, 152).trim()}...` : description;
  const resolvedOgImage = ogImage.startsWith("http") ? ogImage : `${SITE_CONFIG.url}${ogImage}`;

  return {
    title: fullTitle,
    description: trimmedDesc,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: trimmedDesc,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "article",
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: trimmedDesc,
      images: [resolvedOgImage],
    },
  };
}

export function buildTechArticleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  image = "/images/canal-cross-section-diagram-bed-level-berm-side-slope.webp",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    description,
    image: image.startsWith("http") ? image : `${SITE_CONFIG.url}${image}`,
    datePublished,
    dateModified,
    mainEntityOfPage: `${SITE_CONFIG.url}${path}`,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.author.name,
      jobTitle: SITE_CONFIG.author.role,
      url: SITE_CONFIG.author.youtubeChannel,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    proficiencyLevel: "Beginner to Intermediate",
  };
}

export function buildHowToSchema({
  name,
  description,
  totalTime = "PT25M",
  steps,
}: {
  name: string;
  description: string;
  totalTime?: string;
  steps: { name: string; text: string; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime,
    supply: [
      { "@type": "HowToSupply", name: "Field Level Book (RD, Offset, NSL)" },
      { "@type": "HowToSupply", name: "Canal Design L-Section Parameters (Bed Level, FSL, CBL)" },
    ],
    tool: [{ "@type": "HowToTool", name: "Microsoft Excel or HydroCross Online Plotter" }],
    step: steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
      ...(s.url ? { url: `${SITE_CONFIG.url}${s.url}` } : {}),
    })),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: `${SITE_CONFIG.url}${c.path}`,
    })),
  };
}

export function buildVideoObjectSchema({
  name,
  description,
  videoId,
  duration,
  uploadDate,
  thumbnailPath = "/images/youtube-canal-cross-section-tutorial-cover.webp",
}: {
  name: string;
  description: string;
  videoId: string;
  duration: string;
  uploadDate: string;
  thumbnailPath?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [
      `${SITE_CONFIG.url}${thumbnailPath}`,
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ],
    uploadDate,
    duration,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
  };
}
