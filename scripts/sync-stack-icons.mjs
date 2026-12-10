#!/usr/bin/env node
/**
 * Baixa os ícones das stacks (set "devicon" do Iconify) para public/icons/stack
 * e os ícones sociais do Navbar para public/icons/social.
 *
 * Os ícones são servidos pelo próprio site em vez de serem carregados do
 * api.iconify.design em runtime. Para adicionar uma stack nova:
 *   1. inclua o slug em STACK_ICON_SLUGS (src/components/ui/stackIcons.ts)
 *   2. rode: node scripts/sync-stack-icons.mjs
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "icons", "stack");
const socialDir = join(root, "public", "icons", "social");

// ícone do Iconify -> nome do arquivo em public/icons/social
const SOCIAL_ICONS = {
  "simple-icons:github": "github",
  "logos:linkedin-icon": "linkedin",
  "logos:google-gmail": "gmail",
};

async function download(icon, file) {
  const res = await fetch(`https://api.iconify.design/${icon}.svg`);
  if (!res.ok) throw new Error(`${icon} -> HTTP ${res.status}`);
  await writeFile(file, await res.text());
  console.log(`ok  ${icon}`);
}

const source = await readFile(join(root, "src", "components", "ui", "stackIcons.ts"), "utf8");
const block = source.match(/STACK_ICON_SLUGS = \[([\s\S]*?)\]/);
if (!block) throw new Error("STACK_ICON_SLUGS não encontrado em stackIcons.ts");
const slugs = [...block[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);

await mkdir(outDir, { recursive: true });
for (const slug of slugs) {
  await download(`devicon:${slug}`, join(outDir, `${slug}.svg`));
}

await mkdir(socialDir, { recursive: true });
for (const [icon, name] of Object.entries(SOCIAL_ICONS)) {
  await download(icon, join(socialDir, `${name}.svg`));
}
