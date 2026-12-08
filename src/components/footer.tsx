import Link from 'next/link';
import { Mail } from 'lucide-react';
import { getLocalePath } from '@/lib/i18n';

interface FooterProps {
  lang: string;
}

// ============================================
// Shared Data (same across all languages)
// ============================================
const socialLinks: { name: string; href: string; icon: React.ReactNode }[] = [
  {
    name: 'Contact',
    href: 'docs/support/community-interaction',
    icon: <Mail className="size-4" />,
  },
];

// ============================================
// Internal link paths (only labels need translation)
// ============================================
const internalPaths = {
  aboutProject: 'docs/guide/wiki/basic-concepts/project-introduction',
  contactUs: 'docs/support/community-interaction',
  installation: 'docs/ops',
  userGuide: 'docs',
  apiDocs: 'docs/user/api-address',
} as const;

// ============================================
// Translations (only text that differs by language)
// ============================================
interface FooterTranslation {
  sections: {
    about: {
      title: string;
      aboutProject: string;
      contactUs: string;
    };
    docs: {
      title: string;
      installation: string;
      userGuide: string;
      apiDocs: string;
    };
  };
  notice: string;
}

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const translations: Record<string, FooterTranslation> = {
  zh: {
    sections: {
      about: {
        title: '关于',
        aboutProject: '关于项目',
        contactUs: '联系我们',
      },
      docs: {
        title: '文档',
        installation: '运维 / 管理员',
        userGuide: '快速上手',
        apiDocs: 'API 地址',
      },
    },
    notice:
      'TokenLink 文档基于开源项目 New API 的文档改编，与 New API 官方及 QuantumNous 无隶属关系。',
  },
  en: {
    sections: {
      about: {
        title: 'About',
        aboutProject: 'About Project',
        contactUs: 'Contact Us',
      },
      docs: {
        title: 'Docs',
        installation: 'Ops / Admin',
        userGuide: 'Get Started',
        apiDocs: 'API Addresses',
      },
    },
    notice:
      'TokenLink documentation is adapted from the open-source New API docs and is not affiliated with the official New API project or QuantumNous.',
  },
  ja: {
    sections: {
      about: {
        title: '概要',
        aboutProject: 'プロジェクトについて',
        contactUs: 'お問い合わせ',
      },
      docs: {
        title: 'ドキュメント',
        installation: '運用 / 管理者',
        userGuide: 'はじめに',
        apiDocs: 'API アドレス',
      },
    },
    notice:
      'TokenLink ドキュメントはオープンソースの New API ドキュメントをもとに作成されており、New API 公式および QuantumNous とは関係ありません。',
  },
};

// ============================================
// Build sections from translations
// ============================================
function buildSections(
  t: FooterTranslation
): { title: string; links: FooterLink[] }[] {
  return [
    {
      title: t.sections.about.title,
      links: [
        {
          label: t.sections.about.aboutProject,
          href: internalPaths.aboutProject,
        },
        { label: t.sections.about.contactUs, href: internalPaths.contactUs },
      ],
    },
    {
      title: t.sections.docs.title,
      links: [
        { label: t.sections.docs.userGuide, href: internalPaths.userGuide },
        { label: t.sections.docs.apiDocs, href: internalPaths.apiDocs },
        {
          label: t.sections.docs.installation,
          href: internalPaths.installation,
        },
      ],
    },
  ];
}

// ============================================
// Footer Component
// ============================================
export function Footer({ lang }: FooterProps) {
  const t = translations[lang] || translations.en;
  const sections = buildSections(t);

  return (
    <footer className="border-fd-border bg-fd-card/30 mt-auto border-t backdrop-blur-sm">
      <div className="mx-auto max-w-[1400px] px-6 py-12">
        {/* Top: Links Grid */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pb-10 md:grid-cols-2 lg:gap-x-12">
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-fd-foreground mb-4 text-sm font-semibold">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-fd-muted-foreground hover:text-fd-foreground text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={getLocalePath(lang, link.href)}
                        className="text-fd-muted-foreground hover:text-fd-foreground text-sm transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom: Copyright and Social */}
        <div className="border-fd-border flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center">
          {/* Left: Site name and attribution */}
          <div className="text-fd-muted-foreground flex max-w-2xl flex-col gap-2 text-xs">
            <p>
              <a
                href="https://tokenlink.one"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-fd-foreground transition-colors"
              >
                TokenLink
              </a>
            </p>
            <p>{t.notice}</p>
          </div>

          {/* Right: Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const isExternal = social.href.startsWith('http');
              const Component = isExternal ? 'a' : Link;
              return (
                <Component
                  key={social.name}
                  href={
                    isExternal ? social.href : getLocalePath(lang, social.href)
                  }
                  {...(isExternal && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                  className="text-fd-muted-foreground hover:text-fd-foreground transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </Component>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
