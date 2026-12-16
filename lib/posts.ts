import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

/**
 * Blog posts are markdown files in content/blog. The file name is the slug.
 * Frontmatter: title, dek, date (YYYY-MM-DD), location, cover, coverAlt, tags.
 */

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const PUBLIC_DIR = path.join(process.cwd(), "public");

export type ImageSize = { width: number; height: number };

export type PostMeta = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  location?: string;
  cover?: string;
  coverAlt?: string;
  tags: string[];
  readingMinutes: number;
};

export type Post = PostMeta & {
  content: string;
  /** Pixel sizes of every local image the post uses, keyed by src. */
  images: Record<string, ImageSize>;
};

const readFile = (slug: string) =>
  matter(fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8"));

const toMeta = (slug: string, data: Record<string, unknown>, body: string) => ({
  slug,
  title: String(data.title ?? slug),
  dek: String(data.dek ?? ""),
  // gray-matter turns bare dates into Date objects.
  date:
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? ""),
  location: data.location ? String(data.location) : undefined,
  cover: data.cover ? String(data.cover) : undefined,
  coverAlt: data.coverAlt ? String(data.coverAlt) : undefined,
  tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
  readingMinutes: Math.max(1, Math.round(body.split(/\s+/).length / 230)),
});

export const getPostSlugs = () =>
  fs.existsSync(POSTS_DIR)
    ? fs
        .readdirSync(POSTS_DIR)
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.replace(/\.md$/, ""))
    : [];

export const getAllPosts = (): PostMeta[] =>
  getPostSlugs()
    .map((slug) => {
      const { data, content } = readFile(slug);
      return toMeta(slug, data, content);
    })
    .sort((a, b) => b.date.localeCompare(a.date));

/** Local image paths: markdown images, gallery lines and the cover. */
const imagePaths = (content: string, cover?: string) => {
  const found = new Set<string>();
  for (const m of content.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)/g)) found.add(m[1]);
  for (const m of content.matchAll(/^(\/\S+\.(?:jpe?g|png|webp|gif))/gim))
    found.add(m[1]);
  if (cover?.startsWith("/")) found.add(cover);
  return [...found];
};

export const getPost = async (slug: string): Promise<Post | null> => {
  if (!getPostSlugs().includes(slug)) return null;
  const { data, content } = readFile(slug);
  const meta = toMeta(slug, data, content);
  const images: Record<string, ImageSize> = {};
  await Promise.all(
    imagePaths(content, meta.cover).map(async (src) => {
      const file = path.join(PUBLIC_DIR, src);
      if (!fs.existsSync(file)) return;
      const { width, height } = await sharp(file).metadata();
      if (width && height) images[src] = { width, height };
    })
  );
  return { ...meta, content, images };
};
