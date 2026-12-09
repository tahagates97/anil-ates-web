export type ArticleLocale = "tr" | "en";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UUID_PATTERN =
  "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const IMAGE_PATH_PATTERN = new RegExp(
  `^articles/${UUID_PATTERN}/${UUID_PATTERN}\\.(webp|png|jpg)$`,
);
const UUID_VALUE_PATTERN = new RegExp(`^${UUID_PATTERN}$`);

export const ARTICLE_PAGE_SIZE = 9;

export function isArticleSlug(value: string): boolean {
  return value.length > 0 && value.length <= 200 && SLUG_PATTERN.test(value);
}

export function isUuid(value: string): boolean {
  return UUID_VALUE_PATTERN.test(value);
}

export function isArticleImagePath(value: string): boolean {
  return IMAGE_PATH_PATTERN.test(value);
}

export function listPath(locale: ArticleLocale, page = 1): string {
  const base = locale === "tr" ? "/yazilar/" : "/en/articles/";
  return page > 1 ? `${base}?page=${page}` : base;
}

export function articlePath(locale: ArticleLocale, slug: string): string {
  const base = locale === "tr" ? "/yazilar/" : "/en/articles/";
  return `${base}${encodeURIComponent(slug)}/`;
}

export function imagePublicPath(storagePath: string): string | null {
  if (!isArticleImagePath(storagePath)) {
    return null;
  }

  return `/gorseller/${storagePath.split("/").map(encodeURIComponent).join("/")}`;
}

export function otherLocale(locale: ArticleLocale): ArticleLocale {
  return locale === "tr" ? "en" : "tr";
}

export function parsePage(url: URL): number | null {
  const raw = url.searchParams.get("page");

  if (raw === null || raw.trim() === "") {
    return 1;
  }

  if (!/^[1-9]\d{0,3}$/.test(raw)) {
    return null;
  }

  return Number(raw);
}

export function absoluteUrl(origin: string, path: string): string {
  return `${origin}${path}`;
}

export interface ImageRouteParts {
  owner: string;
  file: string;
}

export function imagePathFromParts(owner: string, file: string): string | null {
  if (owner.includes("/") || file.includes("/") || owner.includes("\\") || file.includes("\\")) {
    return null;
  }

  if (owner.includes("%") || file.includes("%") || owner.includes("..") || file.includes("..")) {
    return null;
  }

  const path = `articles/${owner}/${file}`;
  return isArticleImagePath(path) ? path : null;
}

export function storageObjectUrl(origin: string, storagePath: string): string | null {
  if (!isArticleImagePath(storagePath)) {
    return null;
  }

  const encoded = storagePath.split("/").map(encodeURIComponent).join("/");
  return `${origin}/storage/v1/object/article-images/${encoded}`;
}
