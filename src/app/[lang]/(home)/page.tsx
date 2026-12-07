import Link from 'next/link';
import { Hero } from './page.client';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Code2,
  Github,
  Headphones,
  Layers3,
  Puzzle,
  Sparkles,
  Blocks,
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
      'Your guide to a unified AI gateway. Deploy your instance, connect model providers, and make your first API call.',
    getStarted: 'Get started',
    browseTitle: 'Find the guide you need',
    browseDescription:
      'Practical documentation for every stage of your project.',
    allDocs: 'All documentation',
    topics: [
      [
        'Installation & deployment',
        'Docker, panels, clusters, and environment configuration.',
      ],
      [
        'Administration & usage',
        'Manage channels, tokens, models, and your instance.',
      ],
      [
        'API reference',
        'Request parameters, responses, and integration examples.',
      ],
      [
        'AI applications',
        'Connect your favorite clients and development tools.',
      ],
      ['Skills', 'Use TokenLink with coding agents and AI workflows.'],
      [
        'Help & support',
        'Find answers, troubleshoot issues, and join the community.',
      ],
    ],
  },
  zh: {
    badge: '人工智能应用基座',
    title: '承载 AI 应用，管理数字资产，',
    subtitle: '连接',
    highlight: '未来',
    description:
      '从部署你的第一个 AI 网关，到接入模型、管理令牌与调用 API。在这里找到每一步的指南。',
    getStarted: '快速开始',
    browseTitle: '找到你需要的文档',
    browseDescription: '从初次部署到日常管理，按你的目标开始。',
    allDocs: '浏览全部文档',
    topics: [
      ['安装部署', 'Docker、可视化面板、集群部署与环境配置。'],
      ['使用指南', '管理渠道、令牌与模型，了解控制台的各项功能。'],
      ['API 参考', '查阅接口参数、响应格式与调用示例。'],
      ['AI 应用接入', '连接常用 AI 客户端、开发工具与应用。'],
      ['Skills', '让 AI 编程助手在工作流中使用和管理 TokenLink。'],
      ['帮助与支持', '查找常见问题、排查故障，参与社区交流。'],
    ],
  },
  ja: {
    badge: 'あなたの AI ユニバースの基盤',
    title: 'すべての AI プロバイダーを接続し、AI アセットを管理し、',
    subtitle: '',
    highlight: '未来を構築',
    description:
      '統一 AI ゲートウェイの導入ガイド。インスタンスをデプロイし、モデルを接続して、最初の API リクエストを送信しましょう。',
    getStarted: 'クイックスタート',
    browseTitle: '必要なガイドを見つける',
    browseDescription: '初めての導入から日々の運用まで。',
    allDocs: 'すべてのドキュメント',
    topics: [
      ['インストール', 'Docker、管理パネル、クラスターと環境設定。'],
      ['ユーザーガイド', 'チャネル、トークン、モデルを管理。'],
      ['API リファレンス', 'パラメーター、レスポンス、接続サンプル。'],
      ['AI アプリの接続', 'クライアントや開発ツールとの連携。'],
      ['Skills', 'AI コーディングエージェントで TokenLink を活用。'],
      ['ヘルプとサポート', 'よくある質問、問題の解決、コミュニティ。'],
    ],
  },
};

const topicRoutes = [
  { path: 'docs/installation', icon: Boxes },
  { path: 'docs/guide/home', icon: Layers3 },
  { path: 'docs/api', icon: Code2 },
  { path: 'docs/apps', icon: Sparkles },
  { path: 'docs/skills', icon: Puzzle },
  { path: 'docs/support', icon: Headphones },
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
        {lang === 'zh' && (
          <div className="from-brand/8 to-fd-background mt-4 flex flex-wrap items-center justify-between gap-5 rounded-2xl border bg-gradient-to-r p-6">
            <div className="flex items-start gap-4">
              <Blocks className="text-brand mt-1 size-6 shrink-0" aria-hidden />
              <div>
                <h3 className="font-semibold">用任务插件，扩展更多模型能力</h3>
                <p className="text-fd-muted-foreground mt-2 text-sm leading-6">
                  浏览图片、视频与音乐生成插件，查看安装指南与开发文档。
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-medium">
              <Link
                href="/zh/plugins"
                className="text-brand inline-flex items-center gap-2"
              >
                浏览插件市场
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/zh/docs/plugins" className="hover:text-brand">
                插件文档
              </Link>
            </div>
          </div>
        )}
      </section>

    </div>
  );
}

export async function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
