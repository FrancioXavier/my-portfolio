/**
 * Ícones das stacks, servidos localmente a partir de /public/icons/stack.
 * Os arquivos vêm do set "devicon" do Iconify (scripts/sync-stack-icons.mjs).
 */
export const STACK_ICON_SLUGS = [
  "amazonwebservices",
  "cloudflare",
  "docker",
  "github",
  "go",
  "googlecloud",
  "grafana",
  "javascript",
  "kubernetes",
  "laravel",
  "linux",
  "mongodb",
  "mysql",
  "nextjs",
  "nginx",
  "nodejs",
  "php",
  "postgresql",
  "prometheus",
  "react",
  "redis",
  "tailwindcss",
  "typescript",
  "vuejs",
] as const;

const AVAILABLE = new Set<string>(STACK_ICON_SLUGS);

// Slugs no formato do simple-icons / apelidos -> nome do arquivo devicon
const ALIASES: Record<string, string> = {
  nodedotjs: "nodejs",
  nextdotjs: "nextjs",
  vuedotjs: "vuejs",
  githubactions: "github",
  golang: "go",
  aws: "amazonwebservices",
  gcp: "googlecloud",
};

export function getStackIconUrl(name: string, icon?: string): string | null {
  const raw = icon || name.toLowerCase().replace(/\./g, "dot").replace(/\s+/g, "");
  const slug = ALIASES[raw] ?? raw;
  return AVAILABLE.has(slug) ? `/icons/stack/${slug}.svg` : null;
}
