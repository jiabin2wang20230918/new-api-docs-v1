import type { Metadata } from 'next';
import { getLocalePath, i18n } from './i18n';

// Set SITE_URL at build time to choose a different canonical documentation domain.
export function resolveSiteUrl(value = 'https://docs.tokenlink.one'): URL {
  const url = new URL(value);
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/'
  ) {
    throw new Error(
      'SITE_URL must be an absolute HTTP(S) origin, e.g. https://docs.tokenlink.one'
    );
  }
  return url;
}

export const baseUrl = resolveSiteUrl(process.env.SITE_URL || undefined);

export const siteMetadata: Record<
  string,
  { title: string; description: string }
> = {
  en: {
    title: 'TokenLink Documentation',
    description:
      'TokenLink documentation: get an API key, use the right API address (https://tokenlink.one/v1 for OpenAI-compatible, https://tokenlink.one for Anthropic / Claude Code), and connect OpenCode, Cherry Studio, CC Switch, Claude Code and Cursor.',
  },
  zh: {
    title: 'TokenLink 文档',
    description:
      'TokenLink 文档：拿到 API Key，填对 API 地址（OpenAI 兼容 https://tokenlink.one/v1，Anthropic / Claude Code 用 https://tokenlink.one），接入 OpenCode、Cherry Studio、CC Switch、Claude Code、Cursor 等客户端。',
  },
  ja: {
    title: 'TokenLink ドキュメント',
    description:
      'TokenLink ドキュメント：API キーの取得、正しい API アドレス（OpenAI 互換は https://tokenlink.one/v1、Anthropic / Claude Code は https://tokenlink.one）、OpenCode・Cherry Studio・CC Switch・Claude Code・Cursor の設定。',
  },
};

const ogLocales: Record<string, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  ja: 'ja_JP',
};

export function getLanguageAlternates(
  path: string,
  languages: string[] = i18n.languages
) {
  const alternates: Record<string, string> = {};
  for (const lang of languages) {
    alternates[lang] = new URL(getLocalePath(lang, path), baseUrl).href;
  }
  const defaultLang = languages.includes(i18n.defaultLanguage)
    ? i18n.defaultLanguage
    : languages[0];
  if (defaultLang) alternates['x-default'] = alternates[defaultLang];
  return alternates;
}

export function createPageMetadata({
  lang,
  path = '',
  title,
  description,
  languages = i18n.languages,
  image,
}: {
  lang: string;
  path?: string;
  title: string;
  description?: string;
  languages?: string[];
  image?: string;
}): Metadata {
  const url = new URL(getLocalePath(lang, path), baseUrl).href;
  return createMetadata({
    title,
    description,
    alternates: {
      canonical: url,
      languages: getLanguageAlternates(path, languages),
    },
    openGraph: {
      url,
      locale: ogLocales[lang],
      alternateLocale: languages
        .filter((item) => item !== lang)
        .map((item) => ogLocales[item]),
      ...(image
        ? { images: [{ url: image, width: 1200, height: 630, alt: title }] }
        : {}),
    },
    ...(image
      ? { twitter: { card: 'summary_large_image', images: image } }
      : {}),
  });
}

export function createMetadata(override: Metadata): Metadata {
  return {
    metadataBase: baseUrl,
    ...override,
    // TokenLink "Linked T" mark. favicon.ico serves browser tabs; the SVG icon scales cleanly
    // and the PNG is used for touch icons and social previews.
    // Icons live under /assets/ (or are favicon.ico) so the i18n middleware leaves them alone.
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/assets/tokenlink/a-icon-dark.svg', type: 'image/svg+xml' },
        { url: '/assets/tokenlink/a-icon-dark.png', type: 'image/png' },
      ],
      apple: { url: '/assets/tokenlink/a-icon-dark.png' },
    },
    openGraph: {
      title: override.title ?? undefined,
      description: override.description ?? undefined,
      images: '/assets/tokenlink/a-icon-dark.png',
      siteName: 'TokenLink Documentation',
      type: 'website',
      ...override.openGraph,
    },
    twitter: {
      card: 'summary',
      title: override.title ?? undefined,
      description: override.description ?? undefined,
      images: '/assets/tokenlink/a-icon-dark.png',
      ...override.twitter,
    },
  };
}
