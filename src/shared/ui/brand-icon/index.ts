export {
  BrandDiscord,
  BrandFacebook,
  BrandGitHub,
  BrandIcon,
  BrandInstagram,
  BrandReddit,
  BrandSlack,
  BrandTelegram,
  BrandTikTok,
  BrandWhatsApp,
  BrandX,
  BrandYouTube,
  type BrandIconProps,
  type BrandIconVariant
} from './brand-icon';
// Metadata is deliberately NOT re-exported here: this entry is a client module, and Server Components must read it
// from `@sloi/ui-kit/icon-catalog` instead (see docs/adoption/server-components.md).
export type { BrandName } from './brand-catalog';
