import { ToolDefinition, ToolCategory } from '@/types/tool';
import { textTools } from './tools/text';
import { developerTools } from './tools/developer';
import { imageTools } from './tools/image';
import { pdfTools } from './tools/pdf';
import { calculatorTools } from './tools/calculators';
import { generatorTools } from './tools/generators';
import { miscTools } from './tools/misc';
import { ENRICHMENT_PART_1 } from './tools/enrichment-part1';
import { ENRICHMENT_PART_2 } from './tools/enrichment-part2';

const ENRICHMENT_MAP = {
  ...ENRICHMENT_PART_1,
  ...ENRICHMENT_PART_2,
};

const RAW_TOOLS: ToolDefinition[] = [
  ...textTools,
  ...developerTools,
  ...imageTools,
  ...pdfTools,
  ...calculatorTools,
  ...generatorTools,
  ...miscTools,
];

export const TOOLS: ToolDefinition[] = RAW_TOOLS.map((tool) => {
  const extra = ENRICHMENT_MAP[tool.slug];
  if (!extra) return tool;
  return {
    ...tool,
    content: {
      ...tool.content,
      deepDive: extra.deepDive,
      examples: extra.examples,
    },
  };
});

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getAllToolSlugs(): string[] {
  return TOOLS.map((t) => t.slug);
}

export function getPopularTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.isPopular);
}
