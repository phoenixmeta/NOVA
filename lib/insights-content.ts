export type InsightLocale = "zh" | "en";
export type ChannelId = "education" | "identity" | "wealth" | "health" | "perspectives";
export type Bi = { zh: string; en: string };
export const phrase = (locale: InsightLocale, value: Bi) => value[locale];

export const channels: { id: ChannelId; title: Bi; subtitle: Bi; description: Bi; image: string }[] = [
  { id: "education", title: { zh: "香港升学", en: "Hong Kong Education" }, subtitle: { zh: "教育洞察", en: "Education insights" }, description: { zh: "以官方申请渠道为起点，梳理不同背景家庭的升学路径。", en: "Explore admissions pathways from official sources and the questions that matter to each family." }, image: "/images/education-v3/education-hero.png" },
  { id: "identity", title: { zh: "身份政策", en: "Identity & Immigration" }, subtitle: { zh: "移居与居留", en: "Mobility & residence" }, description: { zh: "区分政策原文、申请条件与家庭规划判断。", en: "Separate official policy, eligibility and family planning considerations." }, image: "/images/identity-v3/identity-hong-kong.png" },
  { id: "wealth", title: { zh: "财富传承", en: "Wealth & Legacy" }, subtitle: { zh: "资产与保障", en: "Assets & protection" }, description: { zh: "理解监管变化，整理家庭长期保障与传承问题。", en: "Understand regulatory change and long-term family protection questions." }, image: "/images/wealth-v3/family-harbour.png" },
  { id: "health", title: { zh: "健康与医疗", en: "Global Health" }, subtitle: { zh: "跨境与保障", en: "Cross-border care" }, description: { zh: "核对医疗机构信息、费用与患者授权边界。", en: "Check provider information, charges and patient authorization boundaries." }, image: "/images/health-v2-family-scenes.png" },
  { id: "perspectives", title: { zh: "全球视野", en: "Global Perspectives" }, subtitle: { zh: "趋势与实践", en: "Trends & practice" }, description: { zh: "把教育、身份、财富和健康放回家庭决策的同一张地图。", en: "Connect education, identity, wealth and health in one family decision map." }, image: "/images/identity-v3/identity-world.png" },
];

export type Source = { name: string; url: string; publishedAt?: string; checkedAt: string };
export type ContentBlock =
  | { kind: "heading" | "paragraph" | "quote"; text: Bi }
  | { kind: "list"; items: Bi[] }
  | { kind: "table"; headers: [Bi, Bi]; rows: [Bi, Bi][] }
  | { kind: "image"; src: string; alt: Bi }
  | { kind: "link"; label: Bi; url: string };
export type Article = {
  slug: string; channel: ChannelId; title: Bi; summary: Bi; image: string; tags: Bi[];
  source: Source; keyPoints: Bi[]; facts: Bi[]; analysis: Bi[]; actions: Bi[];
  related: ChannelId[]; topic: string; featured?: boolean; contentBlocks?: ContentBlock[];
  status: "editorial-preview"; author: Bi; reviewer: null; publishedAt: null; updatedAt: null;
};
const bi = (zh: string, en: string): Bi => ({ zh, en });
// Only approved articles may be added to the production catalogue.
export const articles: Article[] = [];
export const policies: { channel: ChannelId; status: string; title: Bi; analysis: Bi; authority: Bi; source: Source; effectiveLabel: Bi }[] = [];
export const topics = [
  { slug: "hong-kong-education", title: bi("香港教育与全球升学", "Hong Kong education and global study"), image: "/images/education-v3/education-hero.png" },
  { slug: "identity-global", title: bi("香港身份与全球布局", "Hong Kong identity and global planning"), image: "/images/identity-v3/identity-global.png" },
  { slug: "family-wealth", title: bi("家庭财富与传承", "Family wealth and legacy"), image: "/images/wealth-v3/family-harbour.png" },
  { slug: "international-health", title: bi("国际医疗与健康规划", "International healthcare and health planning"), image: "/images/health-v2-landscape.png" },
];
export const faqs: { channel: ChannelId; question: Bi; answer: Bi }[] = [];
export function searchArticles(input: { channel?: ChannelId; query?: string; tag?: string; page?: number; pageSize?: number }) {
  const q = (input.query ?? "").trim().toLocaleLowerCase();
  const tag = (input.tag ?? "").trim().toLocaleLowerCase();
  const filtered = articles.filter(a => (!input.channel || a.channel === input.channel) && (!q || [a.title.zh, a.title.en, a.summary.zh, a.summary.en, a.channel, ...a.tags.flatMap(t => [t.zh, t.en])].some(v => v.toLocaleLowerCase().includes(q))) && (!tag || a.tags.some(t => [t.zh, t.en].some(v => v.toLocaleLowerCase() === tag))));
  const pageSize = Math.min(20, Math.max(1, input.pageSize ?? 5));
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pages, Math.max(1, Number.isFinite(input.page) ? Math.floor(input.page!) : 1));
  return { items: filtered.slice((page - 1) * pageSize, page * pageSize), total: filtered.length, page, pages };
}
export const channelById = (id: string) => channels.find(c => c.id === id);
export const articleBySlug = (slug: string) => articles.find(a => a.slug === slug);
