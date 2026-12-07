import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { baseOptions, linkItems } from '@/lib/layout.shared';
import {
  NavbarMenu,
  NavbarMenuContent,
  NavbarMenuLink,
  NavbarMenuTrigger,
} from 'fumadocs-ui/layouts/home/navbar';
import { Footer } from '@/components/footer';
import Link from 'fumadocs-core/link';
import Image from 'next/image';
import Preview from '@/../public/assets/tokenlink-dashboard-dark.png';
import {
  Rocket,
  Download,
  HelpCircle,
  Sparkles,
  BookOpen,
  Blocks,
  type LucideIcon,
} from 'lucide-react';
import { getLocalePath } from '@/lib/i18n';

// Navigation items configuration
const NAV_ITEMS = [
  { key: 'start', icon: Rocket, path: '' },
  { key: 'api', icon: BookOpen, path: '/user/api-address' },
  { key: 'support', icon: HelpCircle, path: '/user/errors' },
  { key: 'apps', icon: Sparkles, path: '/apps' },
  { key: 'install', icon: Download, path: '/ops' },
] as const;

// Internationalization text
const i18nText: Record<
  string,
  Record<string, { text: string; desc: string }>
> = {
  en: {
    title: { text: 'Documentation', desc: '' },
    apiDocs: { text: 'Apifox Playground', desc: '' },
    skills: { text: 'Skills', desc: '' },
    start: {
      text: 'Getting Started',
      desc: 'API key + the right API address — start here.',
    },
    install: {
      text: 'Ops / Admin',
      desc: 'Deployment and administration (for operators).',
    },
    support: { text: 'Common errors', desc: '401/403, /v1 mistakes, models, streaming.' },
    api: {
      text: 'API Addresses',
      desc: 'OpenAI-compatible /v1 vs Anthropic (no /v1).',
    },
    apps: {
      text: 'Clients',
      desc: 'OpenCode, Cherry Studio, CC Switch, Claude Code, Cursor.',
    },
  },
  zh: {
    title: { text: '文档', desc: '' },
    apiDocs: { text: 'Apifox 操练场', desc: '' },
    skills: { text: 'Skills', desc: '' },
    start: { text: '快速上手', desc: 'API Key + 正确的 API 地址，从这里开始。' },
    install: { text: '运维 / 管理员', desc: '部署与管理（管理员使用）。' },
    support: { text: '常见错误', desc: '401/403、/v1 填错、模型与流式问题。' },
    api: { text: 'API 地址', desc: 'OpenAI 兼容加 /v1，Anthropic 不加 /v1。' },
    apps: { text: '客户端接入', desc: 'OpenCode、Cherry Studio、CC Switch、Claude Code、Cursor。' },
  },
  ja: {
    title: { text: 'ドキュメント', desc: '' },
    apiDocs: { text: 'Apifox プレイグラウンド', desc: '' },
    skills: { text: 'Skills', desc: '' },
    start: { text: 'はじめに', desc: 'API キーと正しい API アドレスから始めましょう。' },
    install: {
      text: '運用 / 管理者',
      desc: 'デプロイと管理（管理者向け）。',
    },
    support: {
      text: 'よくあるエラー',
      desc: '401/403、/v1 の過不足、モデル、ストリーミング。',
    },
    api: {
      text: 'API アドレス',
      desc: 'OpenAI 互換は /v1、Anthropic は /v1 なし。',
    },
    apps: {
      text: 'クライアント接続',
      desc: 'OpenCode、Cherry Studio、CC Switch、Claude Code、Cursor。',
    },
  },
};

// Get localized text
const getTexts = (lang: string) => i18nText[lang] || i18nText.en;

// Build navigation items
const buildNavItems = (lang: string, docsUrl: string) => {
  const texts = getTexts(lang);
  return NAV_ITEMS.map(({ key, icon: Icon, path }) => ({
    text: texts[key].text,
    desc: texts[key].desc,
    url: `${docsUrl}${path}`,
    Icon,
  }));
};

// Menu link item component
function MenuLinkItem({
  item,
  className,
}: {
  item: { text: string; desc: string; url: string; Icon: LucideIcon };
  className?: string;
}) {
  const { Icon, text, desc, url } = item;
  return (
    <NavbarMenuLink href={url} className={className}>
      <Icon className="bg-fd-primary text-fd-primary-foreground mb-2 rounded-md p-1" />
      <p className="font-medium">{text}</p>
      <p className="text-fd-muted-foreground text-sm">{desc}</p>
    </NavbarMenuLink>
  );
}

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: React.ReactNode;
}) {
  const { lang } = await params;
  const texts = getTexts(lang);
  const docsUrl = getLocalePath(lang, 'docs');
  const navItems = buildNavItems(lang, docsUrl);

  return (
    <div className="flex min-h-screen flex-col">
      <HomeLayout
        {...baseOptions(lang)}
        links={[
          // Mobile menu
          {
            type: 'menu',
            on: 'menu',
            text: texts.title.text,
            items: navItems.map(({ text, url, Icon }) => ({
              text,
              url,
              icon: <Icon />,
            })),
          },
          ...(lang === 'zh'
            ? [
                {
                  type: 'main' as const,
                  on: 'menu' as const,
                  text: '插件',
                  url: '/zh/plugins',
                  icon: <Blocks />,
                },
              ]
            : []),
          // Desktop navigation
          {
            type: 'custom',
            on: 'nav',
            children: (
              <NavbarMenu>
                <NavbarMenuTrigger>
                  <Link href={docsUrl}>{texts.title.text}</Link>
                </NavbarMenuTrigger>
                <NavbarMenuContent className="text-[15px]">
                  {/* First item with preview image */}
                  <NavbarMenuLink href={docsUrl} className="md:row-span-2">
                    <div className="-mx-3 -mt-3">
                      <Image
                        src={Preview}
                        alt="Preview"
                        className="rounded-t-lg object-cover"
                        loading="lazy"
                        fetchPriority="low"
                        style={{
                          maskImage:
                            'linear-gradient(to bottom,white 60%,transparent)',
                        }}
                      />
                    </div>
                    <p className="font-medium">{navItems[0].text}</p>
                    <p className="text-fd-muted-foreground text-sm">
                      {navItems[0].desc}
                    </p>
                  </NavbarMenuLink>
                  {/* Second column */}
                  <MenuLinkItem item={navItems[1]} className="lg:col-start-2" />
                  <MenuLinkItem item={navItems[2]} className="lg:col-start-2" />
                  {/* Third column */}
                  <MenuLinkItem
                    item={navItems[3]}
                    className="lg:col-start-3 lg:row-start-1"
                  />
                  <MenuLinkItem
                    item={navItems[4]}
                    className="lg:col-start-3 lg:row-start-2"
                  />
                </NavbarMenuContent>
              </NavbarMenu>
            ),
          },
          ...(lang === 'zh'
            ? [
                {
                  type: 'main' as const,
                  on: 'nav' as const,
                  text: '插件',
                  url: '/zh/plugins',
                },
              ]
            : []),
          ...linkItems,
        ]}
        className="flex-1 dark:bg-neutral-950 dark:[--color-fd-background:var(--color-neutral-950)]"
      >
        {children}
      </HomeLayout>
      <Footer lang={lang} />
    </div>
  );
}
