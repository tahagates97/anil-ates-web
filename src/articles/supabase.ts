import type { ArticleLocale } from "./paths.ts";

export interface SupabaseConfig {
  origin: string;
  key: string;
}

export interface ArticleRuntimeEnv {
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
  ASSETS: {
    fetch(input: Request | URL | string): Promise<Response>;
  };
}

export function isAllowedSupabaseKey(key: string): boolean {
  if (!key || key.startsWith("sb_secret_") || key.includes("service_role")) {
    return false;
  }

  if (key.startsWith("sb_publishable_")) {
    return true;
  }

  const parts = key.split(".");

  if (parts.length !== 3 || !parts[1]) {
    return false;
  }

  try {
    const padded = parts[1].replaceAll("-", "+").replaceAll("_", "/");
    const payload = JSON.parse(atob(padded.padEnd(Math.ceil(padded.length / 4) * 4, "="))) as { role?: unknown };
    return payload.role === "anon";
  } catch {
    return false;
  }
}

export function readSupabaseConfig(env: Pick<ArticleRuntimeEnv, "SUPABASE_URL" | "SUPABASE_PUBLISHABLE_KEY">): SupabaseConfig | null {
  if (!env.SUPABASE_URL || !env.SUPABASE_PUBLISHABLE_KEY || !isAllowedSupabaseKey(env.SUPABASE_PUBLISHABLE_KEY)) {
    return null;
  }

  try {
    const url = new URL(env.SUPABASE_URL);

    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) {
      return null;
    }

    return {
      origin: url.origin,
      key: env.SUPABASE_PUBLISHABLE_KEY,
    };
  } catch {
    return null;
  }
}

const LIST_COLUMNS = "id,title,slug,excerpt,category,cover_image_path,cover_image_alt,published_at,locale,status";
const DETAIL_COLUMNS = "id,translation_group_id,title,slug,excerpt,content,category,cover_image_path,cover_image_alt,published_at,updated_at,locale,status";
const TRANSLATION_COLUMNS = "title,slug,locale,status,translation_group_id,published_at";
const SITEMAP_COLUMNS = "title,slug,locale,status,translation_group_id,published_at,updated_at";

function articleQuery(select: string, filters: Record<string, string>): string {
  const params = new URLSearchParams({
    select,
    status: "eq.published",
    published_at: `lte.${new Date().toISOString()}`,
    ...filters,
  });
  return `articles?${params.toString()}`;
}

export function listArticlesQuery(locale: ArticleLocale, limit: number, offset: number): string {
  return articleQuery(LIST_COLUMNS, {
    locale: `eq.${locale}`,
    order: "published_at.desc.nullslast,id.desc",
    limit: String(limit),
    offset: String(offset),
  });
}

export function detailArticleQuery(locale: ArticleLocale, slug: string): string {
  return articleQuery(DETAIL_COLUMNS, {
    locale: `eq.${locale}`,
    slug: `eq.${slug}`,
    limit: "1",
  });
}

export function translationQuery(groupId: string, locale: ArticleLocale): string {
  return articleQuery(TRANSLATION_COLUMNS, {
    translation_group_id: `eq.${groupId}`,
    locale: `eq.${locale}`,
    limit: "1",
  });
}

export function sitemapQuery(limit: number, offset: number): string {
  return articleQuery(SITEMAP_COLUMNS, {
    order: "published_at.desc.nullslast,id.desc",
    limit: String(limit),
    offset: String(offset),
  });
}

export function parseContentRange(value: string | null): number | null {
  const match = value ? /\/(\d+)$/.exec(value.trim()) : null;
  return match?.[1] ? Number(match[1]) : null;
}

export interface SupabaseResult {
  rows: unknown[];
  total: number | null;
}

export async function supabaseGet(
  config: SupabaseConfig,
  path: string,
  fetchImpl: typeof fetch,
): Promise<SupabaseResult> {
  const response = await fetchImpl(`${config.origin}/rest/v1/${path}`, {
    headers: {
      apikey: config.key,
      authorization: `Bearer ${config.key}`,
      accept: "application/json",
      prefer: "count=exact",
    },
    redirect: "manual",
    signal: AbortSignal.timeout(8000),
  });

  if (response.status === 416) {
    return {
      rows: [],
      total: parseContentRange(response.headers.get("content-range")),
    };
  }

  if (response.status >= 300 && response.status < 400) {
    throw new Error("redirect");
  }

  if (!response.ok) {
    throw new Error("unavailable");
  }

  const body: unknown = await response.json();

  if (!Array.isArray(body)) {
    throw new Error("unavailable");
  }

  return {
    rows: body,
    total: parseContentRange(response.headers.get("content-range")),
  };
}
