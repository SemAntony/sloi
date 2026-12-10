---
'@sloi/ui-kit': minor
---

New opt-in subpath `@sloi/ui-kit/icons/brands` with 11 brand marks (`BrandFacebook`, `BrandInstagram`, `BrandYouTube`, `BrandTikTok`, `BrandWhatsApp`, `BrandX`, `BrandTelegram`, `BrandReddit`, `BrandDiscord`, `BrandGitHub`, `BrandSlack`) and a `BrandIcon` component (`variant="mono"` draws the mark in `currentColor`, `variant="brand"` uses the owner's official colours), with the same accessibility contract as `Icon`. The marks are not part of the root entry, so they cost nothing for consumers who do not import them. Brand metadata (`BRAND_CATALOG`, `BRAND_CATALOG_COUNT`, `getBrandCatalogEntry`: official colour, guidelines URL, source, recolour restriction) is plain data readable in Server Components from `@sloi/ui-kit/icon-catalog`. Brand marks are trademarks of their owners: follow the linked guidelines (TikTok forbids recolouring, prefer `variant="brand"`) and do not imply endorsement.
