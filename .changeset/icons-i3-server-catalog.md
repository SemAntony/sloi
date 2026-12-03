---
'@sloi/ui-kit': minor
---

New server-readable subpath `@sloi/ui-kit/icon-catalog`: plain data without a client directive (`ICON_CATALOG`, `ICON_CATALOG_CATEGORIES`, `ICON_CATALOG_COUNT`, `getIconCatalogEntry`, `getIconCatalogEntriesByCategory`) with the name, primary category and `mirrorInRtl` flag of every icon, safe to import in Server Components. `ICON_LIBRARY` entries get a `mirrorInRtl` field and a new `forms` category is added. Primary categories are rebalanced without adding or removing icons: `system` shrinks (`Mail`, `Phone`, `Bell` move to `communication`, `FileText`, `FolderOpen` to `files`, `Home`, `ExternalLink` to `navigation`, `Share2`, `Link2` to `actions`, `Calendar`, `Eye`, `EyeOff` to `forms`), so code that iterates `ICON_LIBRARY.system` now sees fewer icons. Icon export names are unchanged.
