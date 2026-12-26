import type BlogPostingSchemaInput from "@/types/BlogPostingSchemaInput";
import type BreadcrumbItem from "@/types/BreadcrumbItem";
import type JsonLdSchema from "@/types/JsonLdSchema";

const getBaseUrl = () => useRuntimeConfig().public.baseUrl;

export const useSchema = (schema: JsonLdSchema | JsonLdSchema[]) => {
  const schemas = Array.isArray(schema) ? schema : [schema];
  const script = schemas.map((s) => JSON.stringify(s, null, 2)).join("\n");
  useHead({
    script: [
      {
        type: "application/ld+json",
        innerHTML: script,
        key: `schema-${schemas[0]?.["@type"] ?? "custom"}`,
      },
    ],
  });
};

export const createWebsiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Andrés Felipe Estupiñan Peláez",
    alternateName: "Andrés Peláez",
    url: getBaseUrl(),
    description:
      "Personal portfolio and blog of Andrés Felipe Estupiñan Peláez, a software engineer.",
    inLanguage: ["en-US", "es-ES"],
  };
};

export const createPersonSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Andrés Felipe Estupiñan Peláez",
    givenName: "Andrés Felipe",
    familyName: "Estupiñan Peláez",
    alternateName: "Andrés Peláez",
    url: getBaseUrl(),
    jobTitle: "Full Stack Software Developer",
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "Java",
      "PHP",
      "C#",
      "Python",
      "Go",
      "Laravel",
      "Vue.js",
      "Nuxt",
      "React",
      "Docker",
      "GitLab CI/CD",
      "GitHub Actions",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Universidad Nacional Abierta y a Distancia (UNAD)",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Servicio Nacional de Aprendizaje (SENA)",
      },
    ],
    worksFor: [
      { "@type": "Organization", name: "Leanware" },
      { "@type": "Organization", name: "Priverion" },
      { "@type": "CollegeOrUniversity", name: "Universidad Santiago de Cali" },
    ],
  };
};

export const createProfilePageSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "About Me - Andrés Peláez",
    description:
      "Get to know Andrés Felipe Estupiñan Peláez, learn how his career began and his academic titles.",
    url: `${getBaseUrl()}/about`,
    mainEntity: createPersonSchema(),
  };
};

export const createBlogPostingSchema = (post: BlogPostingSchemaInput) => {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `${getBaseUrl()}${post.path}`,
    ...(post.date && { datePublished: post.date }),
    ...(post.image?.startsWith("http") ? { image: post.image } : {}),
    author: {
      "@type": "Person",
      name: "Andrés Felipe Estupiñan Peláez",
      url: getBaseUrl(),
    },
    publisher: {
      "@type": "Person",
      name: "Andrés Felipe Estupiñan Peláez",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${getBaseUrl()}${post.path}`,
    },
  };
};

export const createBreadcrumbSchema = (items: BreadcrumbItem[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getBaseUrl()}${item.path}`,
    })),
  };
};

export const createBlogSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Andrés Peláez - Blog",
    description: "Exploring personal topics and engineering.",
    url: `${getBaseUrl()}/blog`,
  };
};
