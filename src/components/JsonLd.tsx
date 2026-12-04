import { education, featured, jobs, me, more, products, siteUrl } from "@/content";

// Structured data, so search engines and AI assistants read one clear answer to "who is this":
// the person, this site, and the profiles elsewhere that are the same person (sameAs).
export function JsonLd() {
  const person = `${siteUrl}/#person`;
  const projects = [featured, ...products, ...more];

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": person,
        name: me.name,
        alternateName: me.fullName,
        givenName: "Easin",
        familyName: "Arafat",
        url: siteUrl,
        image: `${siteUrl}/images/team/easin-arafat.webp`,
        jobTitle: "Full-stack software engineer",
        description: me.summary,
        email: `mailto:${me.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
        sameAs: [me.github, me.linkedin],
        worksFor: jobs
          .filter((j) => j.when.includes("now"))
          .map((j) => ({ "@type": "Organization", name: j.org })),
        alumniOf: education
          .filter((e) => /university|madrasa/i.test(e.where))
          .map((e) => ({ "@type": "EducationalOrganization", name: e.where.split(",")[0] }))
          .filter((o, i, a) => a.findIndex((x) => x.name === o.name) === i),
        knowsAbout: [
          "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "MySQL",
          "PostgreSQL", "Tailwind CSS", "Docker", "Python", "Chrome extensions", "React Native",
          "SaaS development", "E-commerce development", "Self-hosting", "AI agents", "MCP servers",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: me.name,
        inLanguage: "en",
        publisher: { "@id": person },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${me.name} · ${me.headline}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": person },
        about: { "@id": person },
      },
      ...projects
        .filter((p) => p.url)
        .map((p) => ({
          "@type": "CreativeWork",
          name: p.name,
          url: p.url,
          description: p.line,
          creator: { "@id": person },
        })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
