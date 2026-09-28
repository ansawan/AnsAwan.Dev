import {
  siAirtable,
  siAnthropic,
  siClaude,
  siCrewai,
  siDocker,
  siFastapi,
  siGooglecalendar,
  siGooglegemini,
  siGooglesheets,
  siHuggingface,
  siLangchain,
  siLanggraph,
  siMake,
  siN8n,
  siNotion,
  siOllama,
  siPostgresql,
  siPython,
  siSelenium,
  siSupabase,
  siVercel,
  siWhatsapp,
  siZapier,
  type SimpleIcon,
} from "simple-icons";

/**
 * Tool name → brand logo. Matched case-insensitively against the start of the
 * tool name in content.ts (so "Make (Integromat)" matches "make").
 * Tools without an entry render a letter badge instead.
 */
const brands: [string, SimpleIcon][] = [
  ["langchain", siLangchain],
  ["langgraph", siLanggraph],
  ["crewai", siCrewai],
  ["n8n", siN8n],
  ["zapier", siZapier],
  ["make", siMake],
  ["anthropic", siAnthropic],
  ["claude", siClaude],
  ["google (gemini)", siGooglegemini],
  ["gemini", siGooglegemini],
  ["ollama", siOllama],
  ["hugging face", siHuggingface],
  ["supabase", siSupabase],
  ["postgresql", siPostgresql],
  ["python", siPython],
  ["fastapi", siFastapi],
  ["docker", siDocker],
  ["vercel", siVercel],
  ["google calendar", siGooglecalendar],
  ["google sheets", siGooglesheets],
  ["airtable", siAirtable],
  ["notion", siNotion],
  ["whatsapp", siWhatsapp],
  ["selenium", siSelenium],
];

function findBrand(name: string) {
  const n = name.toLowerCase();
  return brands.find(([key]) => n.startsWith(key))?.[1];
}

function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, "").trim().split(/[\s/]+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : words[0].slice(0, 2)).toUpperCase();
}

export function ToolLogo({ name, className = "size-5" }: { name: string; className?: string }) {
  const brand = findBrand(name);
  if (brand) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d={brand.path} />
      </svg>
    );
  }
  return (
    <span
      aria-hidden
      className={`${className} grid place-items-center rounded-[5px] border border-current font-display text-[9px] font-bold leading-none tracking-tight`}
    >
      {initials(name)}
    </span>
  );
}
