import { handleRobots } from "../src/articles/handlers.ts";
import type { ArticleRuntimeEnv } from "../src/articles/supabase.ts";

interface Context {
  request: Request;
  env: ArticleRuntimeEnv;
}

export function onRequest(context: Context): Promise<Response> {
  return handleRobots(context.request, context.env);
}
