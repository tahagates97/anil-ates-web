import { handleArticleDetail } from "../../../src/articles/handlers.ts";
import type { ArticleRuntimeEnv } from "../../../src/articles/supabase.ts";

interface Context {
  request: Request;
  env: ArticleRuntimeEnv;
  params: { slug?: string };
}

export function onRequest(context: Context): Promise<Response> {
  return handleArticleDetail(context.request, context.env, "en", context.params.slug ?? "");
}
