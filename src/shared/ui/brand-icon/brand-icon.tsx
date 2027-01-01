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

/**
 * `BrandFacebook` is the Facebook logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandFacebook} />
 * <BrandIcon brand='BrandFacebook' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandFacebook = createBrandGlyph('BrandFacebook', false);
/**
 * `BrandInstagram` is the Instagram logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandInstagram} />
 * <BrandIcon brand='BrandInstagram' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandInstagram = createBrandGlyph('BrandInstagram', false);
/**
 * `BrandYouTube` is the YouTube logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandYouTube} />
 * <BrandIcon brand='BrandYouTube' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandYouTube = createBrandGlyph('BrandYouTube', false);
/**
 * `BrandTikTok` is the TikTok logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandTikTok} />
 * <BrandIcon brand='BrandTikTok' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandTikTok = createBrandGlyph('BrandTikTok', false);
/**
 * `BrandWhatsApp` is the WhatsApp logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandWhatsApp} />
 * <BrandIcon brand='BrandWhatsApp' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandWhatsApp = createBrandGlyph('BrandWhatsApp', false);
/**
 * `BrandX` is the X logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandX} />
 * <BrandIcon brand='BrandX' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandX = createBrandGlyph('BrandX', false);
/**
 * `BrandTelegram` is the Telegram logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandTelegram} />
 * <BrandIcon brand='BrandTelegram' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandTelegram = createBrandGlyph('BrandTelegram', false);
/**
 * `BrandReddit` is the Reddit logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandReddit} />
 * <BrandIcon brand='BrandReddit' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandReddit = createBrandGlyph('BrandReddit', false);
/**
 * `BrandDiscord` is the Discord logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandDiscord} />
 * <BrandIcon brand='BrandDiscord' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandDiscord = createBrandGlyph('BrandDiscord', false);
/**
 * `BrandGitHub` is the GitHub logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandGitHub} />
 * <BrandIcon brand='BrandGitHub' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const BrandGitHub = createBrandGlyph('BrandGitHub', false);
/**
 * `BrandSlack` is the Slack logo mark, a trademark of its owner.
 *
 * ## Features
 * - Filled glyph in the current text color
 * - Follow the owner guidelines from `BRAND_CATALOG`
 *
 * ## Examples
 * ```tsx
 * <Icon icon={BrandSlack} />
 * <BrandIcon brand='BrandSlack' variant='brand' />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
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

/** Color mode of a {@link BrandIcon}: text color (`mono`) or official color (`brand`). */
export type BrandIconVariant = 'mono' | 'brand';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

/**
 * Props of {@link BrandIcon}.
 *
 * ### Props
 * - `brand` - Which mark to draw (`BrandName`, required)
 * - `variant` - `'mono'` (default) or `'brand'`
 * - `size`, `decorative`, `label` - Same as in `IconProps`
 */
export type BrandIconProps = DistributiveOmit<IconProps, 'icon'> & {
  /** Which mark to draw, for example `BrandGitHub`. */
  brand: BrandName;
  /**
   * `mono` (default) draws the mark in the current text colour, like any other icon. `brand` uses the official
   * colour of the owner (several fixed colours for Slack). Some owners forbid recolouring their mark
   * (`recolorRestricted` in the catalog, for example TikTok): check the linked guidelines and prefer `brand` there.
   */
  variant?: BrandIconVariant;
};

/**
 * `BrandIcon` draws a brand mark by name with the sizes and accessibility of `Icon`.
 *
 * ## Features
 * - Monochrome or official color
 * - Decorative by default
 *
 * ## Examples
 * ```tsx
 * <BrandIcon brand='BrandGitHub' decorative={false} label='GitHub' />
 * ```
 *
 * ### Props
 * - `brand` - Which mark to draw (`BrandName`, required)
 * - `variant` - `'mono'` (default) or `'brand'`
 * - `size`, `decorative`, `label` - Same as in `IconProps`
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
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
