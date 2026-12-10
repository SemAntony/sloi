import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { Icon, type IconProps } from '../icon/icon';
import { BRAND_CATALOG, type BrandName } from './brand-catalog';
import { BRAND_GLYPHS } from './brand-glyphs';

// Brand marks are trademarks of their owners. The glyph data is generated (scripts/sync-brand-icons.mjs) and every
// catalog entry links to the owner's guidelines: read them before using a mark, and never imply endorsement.
// Policy: docs/governance/brand-icons-policy.md

// The glyph type is derived from `Icon` instead of importing lucide-react directly (restricted by the lint config).
type LucideIcon = IconProps['icon'];
type LucideProps = ComponentPropsWithoutRef<LucideIcon>;

/**
 * Builds a glyph that is compatible with `Icon` (same prop surface as a Lucide icon). Brand glyphs are filled
 * shapes, so stroke related Lucide props are accepted and ignored. `withFills` keeps the fixed colours of
 * multicolour marks; otherwise every path inherits `currentColor`.
 */
const createBrandGlyph = (name: BrandName, withFills: boolean): LucideIcon => {
  const glyph = BRAND_GLYPHS[name];

  const BrandGlyph = forwardRef<SVGSVGElement, LucideProps>(
    ({ size = 24, strokeWidth, absoluteStrokeWidth, color, children, ...svgProps }, ref) => {
      // Accepted for compatibility with Lucide icons, meaningless for filled shapes.
      void strokeWidth;
      void absoluteStrokeWidth;
      void color;

      return (
        <svg
          ref={ref}
          xmlns='http://www.w3.org/2000/svg'
          viewBox={glyph.viewBox}
          width={size}
          height={size}
          fill='currentColor'
          stroke='none'
          {...svgProps}
        >
          {glyph.paths.map((glyphPath, index) => (
            <path key={index} d={glyphPath.d} {...(withFills && 'fill' in glyphPath ? { fill: glyphPath.fill } : {})} />
          ))}
          {children}
        </svg>
      );
    }
  );
  BrandGlyph.displayName = name;

  return BrandGlyph;
};

export const BrandFacebook = createBrandGlyph('BrandFacebook', false);
export const BrandInstagram = createBrandGlyph('BrandInstagram', false);
export const BrandYouTube = createBrandGlyph('BrandYouTube', false);
export const BrandTikTok = createBrandGlyph('BrandTikTok', false);
export const BrandWhatsApp = createBrandGlyph('BrandWhatsApp', false);
export const BrandX = createBrandGlyph('BrandX', false);
export const BrandTelegram = createBrandGlyph('BrandTelegram', false);
export const BrandReddit = createBrandGlyph('BrandReddit', false);
export const BrandDiscord = createBrandGlyph('BrandDiscord', false);
export const BrandGitHub = createBrandGlyph('BrandGitHub', false);
export const BrandSlack = createBrandGlyph('BrandSlack', false);

// `satisfies` fails the build when a catalog entry has no component yet.
const MONO_GLYPHS = {
  BrandFacebook,
  BrandInstagram,
  BrandYouTube,
  BrandTikTok,
  BrandWhatsApp,
  BrandX,
  BrandTelegram,
  BrandReddit,
  BrandDiscord,
  BrandGitHub,
  BrandSlack
} as const satisfies Record<BrandName, LucideIcon>;

const MULTICOLOR_GLYPHS: Partial<Record<BrandName, LucideIcon>> = {
  BrandSlack: createBrandGlyph('BrandSlack', true)
};

export type BrandIconVariant = 'mono' | 'brand';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type BrandIconProps = DistributiveOmit<IconProps, 'icon'> & {
  brand: BrandName;
  /**
   * `mono` (default) draws the mark in the current text colour, like any other icon. `brand` uses the official
   * colour of the owner (several fixed colours for Slack). Some owners forbid recolouring their mark
   * (`recolorRestricted` in the catalog, for example TikTok): check the linked guidelines and prefer `brand` there.
   */
  variant?: BrandIconVariant;
};

export const BrandIcon = forwardRef<SVGSVGElement, BrandIconProps>(({ brand, variant = 'mono', style, ...props }, ref) => {
  const entry = BRAND_CATALOG.find((candidate) => candidate.name === brand);
  const useBrandColors = variant === 'brand' && entry !== undefined;
  const glyph = (useBrandColors && MULTICOLOR_GLYPHS[brand]) || MONO_GLYPHS[brand];
  const brandStyle: CSSProperties | undefined =
    useBrandColors && !entry.multicolor ? { color: entry.color, ...style } : style;

  // `props` is a destructured union (decorative | labelled): TypeScript cannot keep the discriminant, so the
  // original union is restored here, the component contract is enforced by `BrandIconProps`.
  return <Icon ref={ref} {...({ ...props, icon: glyph, style: brandStyle } as IconProps)} />;
});

BrandIcon.displayName = 'BrandIcon';
