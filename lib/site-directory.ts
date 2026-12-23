import { localeRouteMap, type SiteLocale } from "./locale-navigation";

type Label = readonly [string, string];
export type DirectoryItem = { label: Label; path?: string };

export const directoryGroups: readonly { title: Label; items: readonly DirectoryItem[] }[] = [
  {
    title: ["专业服务", "Professional Services"],
    items: [
      { label: ["教育规划", "Education Planning"], path: localeRouteMap.education },
      { label: ["身份规划", "Identity Planning"], path: localeRouteMap.identity },
      { label: ["健康服务", "Health Services"], path: localeRouteMap.health },
      { label: ["财富规划", "Wealth planning"], path: "/wealth" },
    ],
  },
  {
    title: ["探索凤启", "Explore Phoenix Nova"],
    items: [
      { label: ["关于我们", "About Us"], path: localeRouteMap.about },
      { label: ["凤启洞察", "Phoenix Insights"], path: localeRouteMap.insights },
      { label: ["启明堂", "NOVA HALL"], path: "/education/nova-hall" },
      { label: ["家庭中心", "Family Center"], path: localeRouteMap.family },
    ],
  },
  {
    title: ["专业洞察", "Expert Insights"],
    items: [
      { label: ["教育洞察", "Education Insights"], path: "/insights/education" },
      { label: ["身份政策", "Identity Policy"], path: "/insights/identity" },
      { label: ["健康资讯", "Health Insights"], path: "/insights/health" },
      { label: ["财富观察", "Wealth Insights"], path: "/insights/wealth" },
    ],
  },
  {
    title: ["客户支持", "Customer Support"],
    items: [
      { label: ["联系我们", "Contact Us"], path: "/about#contact" },
      { label: ["常见问题", "Frequently Asked Questions"], path: "/insights#family-knowledge" },
      { label: ["隐私政策", "Privacy Policy"] },
      { label: ["服务条款", "Terms of Service"] },
    ],
  },
];

export const directoryText = (label: Label, locale: SiteLocale) => label[locale === "zh" ? 0 : 1];
