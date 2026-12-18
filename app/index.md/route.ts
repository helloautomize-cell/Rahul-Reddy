import { indexMarkdown } from "@/lib/llms";

export const dynamic = "force-static";

export function GET() {
  return new Response(indexMarkdown(), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
