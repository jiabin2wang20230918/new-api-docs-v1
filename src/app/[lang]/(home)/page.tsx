import Link from 'next/link';
import { Hero } from './page.client';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Github,
  Headphones,
  KeyRound,
  Link2,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { createPageMetadata, siteMetadata, baseUrl } from '@/lib/metadata';
import { getLocalePath, i18n } from '@/lib/i18n';

const contentMap = {
  en: {
    badge: 'The Foundation of Your AI Universe',
    title: 'Connect all AI providers, manage your AI assets,',
    subtitle: 'build the',
    highlight: 'future',
    description:
      'All you need is an API key and the right API address. Accounts are issued by your administrator — sign in at tokenlink.one, create a key, and connect your SDK or client.',
    getStarted: 'Get started',
    browseTitle: 'Find the guide you need',
    browseDescription: 'Key, address, clients — in that order.',
    allDocs: 'All documentation',
    topics: [
      ['Get started', 'Sign in with the account your admin issued and create an API key.'],
      ['API addresses (must read)', 'OpenAI-compatible: https://tokenlink.one/v1 · Anthropic / Claude Code: https://tokenlink.one'],
      ['First call', 'curl and OpenAI SDK examples you can copy and run.'],
      ['Clients', 'OpenCode, Cherry Studio, CC Switch, Claude Code, Cursor and more.'],
      ['Common errors', '401/403, missing or extra /v1, model not allowed, streaming.'],
      ['Ops / Admin', 'Deployment, channels, billing and system settings for operators.'],
    ],
  },
  zh: {
    badge: '人工智能应用基座',
    title: '承载 AI 应用，管理数字资产，',
    subtitle: '连接',
    highlight: '未来',
    description:
      '你只需要一个 API Key 和正确的 API 地址。账号由管理员开通：登录 tokenlink.one，创建密钥，接入你的 SDK 或客户端。',
    getStarted: '快速上手',
    browseTitle: '找到你需要的文档',
    browseDescription: '密钥 → 地址 → 客户端，按这个顺序开始。',
    allDocs: '浏览全部文档',
    topics: [
      ['快速上手', '用管理员发放的账号登录，创建 API 密钥。'],
      ['API 地址（必读）', 'OpenAI 兼容：https://tokenlink.one/v1 · Anthropic / Claude Code：https://tokenlink.one'],
      ['第一次调用', '可直接复制运行的 curl 与 OpenAI SDK 示例。'],
      ['客户端接入', 'OpenCode、Cherry Studio、CC Switch、Claude Code、Cursor 等。'],
      ['常见错误', '401/403、/v1 多写或少写、模型不可用、流式问题。'],
      ['运维 / 管理员', '部署、渠道、计费与系统设置（管理员使用）。'],
    ],
  },
  ja: {
    badge: 'あなたの AI ユニバースの基盤',
    title: 'すべての AI プロバイダーを接続し、AI アセットを管理し、',
    subtitle: '',
    highlight: '未来を構築',
    description:
      '必要なのは API キーと正しい API アドレスだけ。アカウントは管理者が発行します。tokenlink.one にログインしてキーを作成し、SDK やクライアントに接続しましょう。',
    getStarted: 'はじめに',
    browseTitle: '必要なガイドを見つける',
    browseDescription: 'キー → アドレス → クライアントの順に。',
    allDocs: 'すべてのドキュメント',
    topics: [
      ['はじめに', '管理者発行のアカウントでログインし、API キーを作成。'],
      ['API アドレス（必読）', 'OpenAI 互換：https://tokenlink.one/v1 · Anthropic / Claude Code：https://tokenlink.one'],
      ['最初のリクエスト', 'curl と OpenAI SDK のサンプル。'],
      ['クライアント接続', 'OpenCode、Cherry Studio、CC Switch、Claude Code、Cursor など。'],
      ['よくあるエラー', '401/403、/v1 の過不足、モデル、ストリーミング。'],
      ['運用 / 管理者', 'デプロイ、チャネル、課金、システム設定（管理者向け）。'],
    ],
  },
};

const topicRoutes = [
  { path: 'docs', icon: KeyRound },
  { path: 'docs/user/api-address', icon: Link2 },
  { path: 'docs/user/first-call', icon: Code2 },
  { path: 'docs/apps', icon: Sparkles },
  { path: 'docs/user/errors', icon: Headphones },
  { path: 'docs/ops', icon: Wrench },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const text = siteMetadata[lang] || siteMetadata.en;
  return {
    ...createPageMetadata({
      lang,
      title: text.title,
      description: text.description,
    }),
    title: { absolute: text.title },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const content = contentMap[lang as keyof typeof contentMap] || contentMap.en;
  const canonicalUrl = new URL(getLocalePath(lang), baseUrl).href;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${baseUrl.origin}/#website`,
        url: baseUrl.origin,
        name: 'TokenLink Documentation',
        inLanguage: i18n.languages,
      },
      {
        '@type': 'CollectionPage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: siteMetadata[lang]?.title || siteMetadata.en.title,
        description: content.description,
        inLanguage: lang,
        isPartOf: { '@id': `${baseUrl.origin}/#website` },
        about: {
          '@type': 'SoftwareApplication',
          name: 'TokenLink',
          url: 'https://tokenlink.one/',
        },
      },
    ],
  };

  return (
    <div
      id="home-content"
      className="text-fd-foreground mx-auto w-full max-w-[1400px] px-4 pt-6 pb-16 sm:px-6 lg:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <div
        aria-labelledby="home-title"
        className="text-landing-foreground relative mx-auto flex min-h-[clamp(600px,70vh,900px)] w-full max-w-[1400px] overflow-hidden rounded-2xl border bg-origin-border"
      >
        <Hero>
          <p className="border-brand/50 text-brand w-fit rounded-full border p-2 text-xs font-medium">
            {content.badge}
          </p>
          <h1
            id="home-title"
            className="leading-tighter my-8 text-4xl font-medium text-balance xl:mb-12 xl:text-5xl"
          >
            {content.title}
            <br />
            {content.subtitle}{' '}
            <span className="text-brand">{content.highlight}</span>.
          </h1>
          <div className="flex w-fit flex-row flex-wrap items-center justify-center gap-4">
            <Link
              href={getLocalePath(lang, 'docs')}
              className="bg-brand text-brand-foreground hover:bg-brand-200 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-medium tracking-tight transition-colors max-sm:text-sm"
            >
              <BookOpen className="size-4" />
              {content.getStarted}
            </Link>
            <a
              href="https://github.com/jiabin2wang20230918/new-api"
              target="_blank"
              rel="noreferrer noopener"
              className="bg-fd-secondary text-fd-secondary-foreground hover:bg-fd-accent inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-medium tracking-tight transition-colors max-sm:text-sm"
            >
              <Github className="size-4" />
              GitHub
            </a>
          </div>
        </Hero>
      </div>

      <section aria-labelledby="browse-title" className="mt-12 sm:mt-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="browse-title"
              className="text-2xl font-semibold tracking-tight"
            >
              {content.browseTitle}
            </h2>
            <p className="text-fd-muted-foreground mt-2 text-sm leading-6">
              {content.browseDescription}
            </p>
          </div>
          <Link
            href={getLocalePath(lang, 'docs')}
            className="text-brand inline-flex items-center gap-2 text-sm font-medium"
          >
            {content.allDocs}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topicRoutes.map(({ path, icon: Icon }, index) => (
            <Link
              key={path}
              href={getLocalePath(lang, path)}
              className="group bg-fd-card hover:border-brand/50 hover:bg-brand/5 rounded-2xl border p-6 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Icon className="text-brand size-5" aria-hidden />
                <ArrowRight
                  className="text-fd-muted-foreground/50 group-hover:text-brand size-4"
                  aria-hidden
                />
              </div>
              <h3 className="mt-5 font-semibold">{content.topics[index][0]}</h3>
              <p className="text-fd-muted-foreground mt-2 text-sm leading-6">
                {content.topics[index][1]}
              </p>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}

export async function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
