import { handleSitemap } from "../src/articles/handlers.ts";
import type { ArticleRuntimeEnv } from "../src/articles/supabase.ts";

interface Context {
  request: Request;
  env: ArticleRuntimeEnv;
}

export function onRequest(context: Context): Promise<Response> {
  return handleSitemap(context.request, context.env);
}
