// Site content managed in Keystatic (/keystatic). Read at build time only —
// call these from .astro frontmatter and pass plain objects down to islands.
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

export interface Profile {
  name: string;
  handle: string;
  role: string;
  location: string;
  email: string;
  github: string | null;
  linkedin: string | null;
  x: string | null;
  portrait: string | null;
  greeting: string;
  intro: string;
  devHeadline: string;
  devTagline: string;
  bio: string[];
  focusAreas: { title: string; description: string; icon: 'code' | 'orbit' | 'building' | 'pen' }[];
  currentlyBuilding: { name: string; url: string | null; description: string };
  contactHeading: string;
  contactText: string;
  statusLine: string;
}

export interface Venture {
  slug: string;
  name: string;
  role: string;
  tagline: string;
  url: string | null;
  instagram: string | null;
  icon: 'rocket' | 'zap' | 'building';
  highlights: { label: string; detail: string }[];
  showPressLink: boolean;
  order: number;
}

export type ProjectStatus = 'live' | 'development' | 'archived';

export interface Project {
  slug: string;
  name: string;
  displayName: string;
  plainDescription: string;
  description: string;
  tech: string[];
  status: ProjectStatus;
  impact: string;
  url: string | null;
  order: number;
}

export interface Publication {
  slug: string;
  title: string;
  type: 'journal' | 'conference' | 'preprint' | 'book' | 'article' | 'other';
  authors: string;
  venue: string;
  year: number | null;
  date: string | null;
  url: string | null;
  doi: string;
  abstract: string;
  citation: string;
  featured: boolean;
}

export interface HomeContent {
  stats: { value: string; label: string }[];
  featuredIn: { name: string; url: string | null }[];
  highlight: string;
}

export interface PressContent {
  heading: string;
  intro: string;
  featured: { outlet: string; title: string; caption: string; image: string | null; url: string | null };
  articles: { outlet: string; title: string; url: string; date: string | null }[];
  videos: { youtubeId: string; title: string }[];
  instagram: { url: string; caption: string }[];
}

const byOrder = <T extends { order: number; name: string }>(a: T, b: T) =>
  a.order - b.order || a.name.localeCompare(b.name);

export async function getProfile(): Promise<Profile> {
  const p = await reader.singletons.profile.readOrThrow();
  return {
    ...p,
    bio: [...p.bio],
    focusAreas: p.focusAreas.map((f) => ({ ...f })),
    currentlyBuilding: { ...p.currentlyBuilding },
  };
}

export async function getHome(): Promise<HomeContent> {
  const h = await reader.singletons.home.read();
  return {
    stats: h ? h.stats.map((s) => ({ ...s })) : [],
    featuredIn: h ? h.featuredIn.map((f) => ({ ...f })) : [],
    highlight: h?.highlight ?? '',
  };
}

export async function getPress(): Promise<PressContent> {
  const p = await reader.singletons.press.readOrThrow();
  return {
    heading: p.heading,
    intro: p.intro,
    featured: { ...p.featured },
    articles: p.articles.map((a) => ({ ...a })),
    videos: p.videos.map((v) => ({ ...v })),
    instagram: p.instagram.map((i) => ({ ...i })),
  };
}

export async function getVentures(): Promise<Venture[]> {
  const all = await reader.collections.ventures.all();
  return all
    .map(({ slug, entry }) => ({
      slug,
      ...entry,
      highlights: entry.highlights.map((h) => ({ ...h })),
      order: entry.order ?? 10,
    }))
    .sort(byOrder);
}

export async function getProjects(): Promise<Project[]> {
  const all = await reader.collections.projects.all();
  return all
    .map(({ slug, entry }) => ({
      slug,
      ...entry,
      displayName: entry.displayName || entry.name,
      tech: [...entry.tech],
      order: entry.order ?? 10,
    }))
    .sort(byOrder);
}

/** Published publications only, newest first. Drafts never leave Keystatic. */
export async function getPublications(): Promise<Publication[]> {
  const all = await reader.collections.publications.all();
  return all
    .filter(({ entry }) => entry.status === 'published')
    .map(({ slug, entry }) => {
      const { status: _status, ...rest } = entry;
      return { slug, ...rest };
    })
    .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || (b.date ?? '').localeCompare(a.date ?? ''));
}

export interface NowContent {
  lastUpdated: string;
  mood: string;
  focus: string[];
  learning: string[];
  notWorkingOn: string[];
}

export async function getNow(): Promise<NowContent | null> {
  const n = await reader.singletons.now.read();
  if (!n) return null;
  return {
    lastUpdated: n.lastUpdated,
    mood: n.mood,
    focus: [...n.focus],
    learning: [...n.learning],
    notWorkingOn: [...n.notWorkingOn],
  };
}
