import { handleImage } from "../../../../src/articles/handlers.ts";
import type { ArticleRuntimeEnv } from "../../../../src/articles/supabase.ts";

interface Context {
  request: Request;
  env: ArticleRuntimeEnv;
  params: { owner?: string; file?: string };
}

export function onRequest(context: Context): Promise<Response> {
  return handleImage(context.request, context.env, context.params.owner, context.params.file);
}
