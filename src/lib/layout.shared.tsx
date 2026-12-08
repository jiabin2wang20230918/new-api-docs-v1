import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { getLocalePath, i18n } from '@/lib/i18n';
import Image from 'next/image';
import type { LinkItemType } from 'fumadocs-ui/layouts/docs';

// GitHub icon link intentionally removed (header entry hidden site-wide).
export const linkItems: LinkItemType[] = [];

// TokenLink "Linked T" mark, swapped with the theme.
export const logo = (
  <>
    <Image
      alt="TokenLink"
      src="/assets/tokenlink/a-icon-light.svg"
      width={20}
      height={20}
      className="size-5 dark:hidden"
      priority
      unoptimized
    />
    <Image
      alt="TokenLink"
      src="/assets/tokenlink/a-icon-dark.svg"
      width={20}
      height={20}
      className="hidden size-5 dark:block"
      priority
      unoptimized
    />
  </>
);

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    i18n,
    nav: {
      url: getLocalePath(locale),
      title: (
        <>
          {logo}
          <span className="font-medium in-[header]:text-[15px] [.uwu_&]:hidden">
            TokenLink
          </span>
        </>
      ),
    },
  };
}
