import { createClient, type EntrySkeletonType } from "contentful";
import type {
  HomeData,
  AboutData,
  SkillsData,
  ProjectsData,
  Project,
  SkillCategory,
} from "../routes/loaders";

// ===========================================
// Contentful CMS Integration
// ===========================================
// To use Contentful:
// 1. Create a free account at https://contentful.com
// 2. Create a Space and add your content types
// 3. Add environment variables to your deployment platform
//
// Environment Variables needed:
// - VITE_CONTENTFUL_SPACE_ID: Your Contentful Space ID
// - VITE_CONTENTFUL_ACCESS_TOKEN: Content Delivery API token
// - VITE_USE_CMS: Set to 'true' to enable CMS

// Check if CMS is enabled
export const isCMSEnabled = (): boolean => {
  return (
    import.meta.env.VITE_USE_CMS === "true" &&
    !!import.meta.env.VITE_CONTENTFUL_SPACE_ID &&
    !!import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN
  );
};

// Create Contentful client (only if credentials exist)
const createContentfulClient = () => {
  const spaceId = import.meta.env.VITE_CONTENTFUL_SPACE_ID;
  const accessToken = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN;

  if (!spaceId || !accessToken) {
    return null;
  }

  return createClient({
    space: spaceId,
    accessToken: accessToken,
  });
};

// Lazy-initialized client
let contentfulClient: ReturnType<typeof createClient> | null = null;

const getClient = () => {
  if (!contentfulClient) {
    contentfulClient = createContentfulClient();
  }
  return contentfulClient;
};

// ===========================================
// Content Type Definitions
// ===========================================
// These should match your Contentful content model

interface HomeEntrySkeleton extends EntrySkeletonType {
  contentTypeId: "home";
  fields: {
    title: string;
    subtitle: string;
    description: string;
    name: string;
  };
}

interface AboutEntrySkeleton extends EntrySkeletonType {
  contentTypeId: "about";
  fields: {
    paragraphs: string[];
    stats: Array<{ label: string; value: string }>;
  };
}

interface SkillCategoryEntrySkeleton extends EntrySkeletonType {
  contentTypeId: "skillCategory";
  fields: {
    title: string;
    skills: string[];
    color: "elite" | "accent";
  };
}

interface ProjectEntrySkeleton extends EntrySkeletonType {
  contentTypeId: "project";
  fields: {
    title: string;
    description: string;
    tech: string[];
    image: string;
    projectUrl?: string;
    sourceUrl?: string;
    order: number;
  };
}

// ===========================================
// Fetch Functions
// ===========================================

export async function fetchHomeFromCMS(): Promise<HomeData | null> {
  const client = getClient();
  if (!client) return null;

  try {
    const entries = await client.getEntries<HomeEntrySkeleton>({
      content_type: "home",
      limit: 1,
    });

    if (entries.items.length === 0) return null;

    const item = entries.items[0];
    return {
      title: item.fields.title as string,
      subtitle: item.fields.subtitle as string,
      description: item.fields.description as string,
      name: item.fields.name as string,
    };
  } catch (error) {
    console.error("Failed to fetch home data from CMS:", error);
    return null;
  }
}

export async function fetchAboutFromCMS(): Promise<AboutData | null> {
  const client = getClient();
  if (!client) return null;

  try {
    const entries = await client.getEntries<AboutEntrySkeleton>({
      content_type: "about",
      limit: 1,
    });

    if (entries.items.length === 0) return null;

    const item = entries.items[0];
    return {
      paragraphs: item.fields.paragraphs as string[],
      stats: item.fields.stats as Array<{ label: string; value: string }>,
    };
  } catch (error) {
    console.error("Failed to fetch about data from CMS:", error);
    return null;
  }
}

export async function fetchSkillsFromCMS(): Promise<SkillsData | null> {
  const client = getClient();
  if (!client) return null;

  try {
    const entries = await client.getEntries<SkillCategoryEntrySkeleton>({
      content_type: "skillCategory",
    });

    if (entries.items.length === 0) return null;

    const categories: SkillCategory[] = entries.items.map((item) => ({
      title: item.fields.title as string,
      skills: item.fields.skills as string[],
      color: item.fields.color as "elite" | "accent",
    }));

    return { categories };
  } catch (error) {
    console.error("Failed to fetch skills data from CMS:", error);
    return null;
  }
}

export async function fetchProjectsFromCMS(): Promise<ProjectsData | null> {
  const client = getClient();
  if (!client) return null;

  try {
    const entries = await client.getEntries<ProjectEntrySkeleton>({
      content_type: "project",
    });

    if (entries.items.length === 0) return null;

    const projects: Project[] = entries.items.map((item) => ({
      title: item.fields.title as string,
      description: item.fields.description as string,
      tech: item.fields.tech as string[],
      image: item.fields.image as string,
      projectUrl: item.fields.projectUrl as string | undefined,
      sourceUrl: item.fields.sourceUrl as string | undefined,
    }));

    return { projects };
  } catch (error) {
    console.error("Failed to fetch projects data from CMS:", error);
    return null;
  }
}
