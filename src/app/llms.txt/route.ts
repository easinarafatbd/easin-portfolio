import { education, featured, jobs, me, more, products, siteUrl, teaching } from "@/content";

export const dynamic = "force-static";

// /llms.txt: a plain-text summary for AI assistants (https://llmstxt.org), built from the same
// content as the page, so the two never disagree. Prerendered at build time, so it is served instantly.
export function GET() {
  const projects = [featured, ...products, ...more];

  const body = `# ${me.name}

> ${me.summary}

Full name: ${me.fullName}. Based in ${me.city}. Writing code since 2023.

## Profiles

- [Website](${siteUrl}): this portfolio
- [GitHub](${me.github}): code
- [LinkedIn](${me.linkedin}): work history
- [CV (PDF)](${siteUrl}${me.cv})
- Email: ${me.email}

## Work

${jobs.map((j) => `- ${j.org}, ${j.role} (${j.when}). ${j.note}`).join("\n")}

## Projects

${projects
  .map((p) => `- ${p.url ? `[${p.name}](${p.url})` : p.name} (${p.kind}): ${p.line}${p.points ? ` ${p.points.map((x) => x.replace(/\.$/, "")).join(". ")}.` : ""}`)
  .join("\n")}

## Skills

- Frontend: TypeScript, JavaScript, React, Next.js, Tailwind CSS
- Backend: Node.js, Express, Python, Puppeteer
- Data: MongoDB, MySQL, PostgreSQL, Redis
- Infrastructure: Docker, Ubuntu, Cloudflare, Git, GitHub
- Also: Chrome extensions, React Native, AI agents, MCP servers

## Teaching

- Taught ${teaching.students} learners digital marketing across ${teaching.labs} computer labs in a Government of Bangladesh skills programme: ${teaching.topics.join(", ")}.

## Education

${education.map((e) => `- ${e.what}, ${e.where} (${e.when})`).join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
