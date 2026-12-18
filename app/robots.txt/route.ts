import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const crawlers = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "OAI-AdsBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Meta-WebIndexer",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

const block = (agent: string) => `User-agent: ${agent}
Allow: /
Disallow: /api/`;

export function GET() {
  const body = `${["*", ...crawlers].map(block).join("\n\n")}

Sitemap: ${absoluteUrl("/sitemap.xml")}
# LLM guide: ${absoluteUrl("/llms.txt")}
# Full content: ${absoluteUrl("/llms-full.txt")}
# Markdown mirror: ${absoluteUrl("/index.md")}
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
