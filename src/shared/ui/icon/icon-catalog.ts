// Server-readable icon catalog metadata (ROADMAP I3).
//
// This module is plain data on purpose: no imports and no client directive. Import it from
// `@sloi/ui-kit/icon-catalog` in Server Components. Reading `ICON_LIBRARY` from the package root on the server
// silently returns empty data because the root entry is a client module (docs/adoption/server-components.md).
//
// Component bindings (the actual Lucide icons) live in `icons.ts`; a type-level check there keeps both in sync.

/** Category names of the icon catalog. */
export const ICON_CATALOG_CATEGORIES = [
  'actions',
  'navigation',
  'status',
  'data',
  'system',
  'forms',
  'files',
  'communication'
] as const;

/** One category of the icon catalog. */
export type IconCatalogCategory = (typeof ICON_CATALOG_CATEGORIES)[number];

/** Server-safe metadata of one icon. */
export type IconCatalogEntry = {
  /** Public export name, for example `IconChevronRight`. */
  readonly name: string;
  /** Exactly one primary category per icon, so counts are never inflated by duplicates. */
  readonly category: IconCatalogCategory;
  /**
   * The glyph points along the reading direction (arrows, chevrons, undo/redo), so it should be flipped
   * horizontally when the text direction is right-to-left. Symmetric and physical-side icons are `false`.
   */
  readonly mirrorInRtl: boolean;
};

const entry = <Name extends string, Category extends IconCatalogCategory, Mirror extends boolean = false>(
  name: Name,
  category: Category,
  mirrorInRtl?: Mirror
) => ({ name, category, mirrorInRtl: (mirrorInRtl ?? false) as Mirror });

/** Metadata of every icon, safe to read in Server Components. */
export const ICON_CATALOG = [
  // actions
  entry('IconPlus', 'actions'),
  entry('IconMinus', 'actions'),
  entry('IconCheck', 'actions'),
  entry('IconX', 'actions'),
  entry('IconPenSquare', 'actions'),
  entry('IconTrash2', 'actions'),
  entry('IconSave', 'actions'),
  entry('IconCopy', 'actions'),
  entry('IconClipboard', 'actions'),
  entry('IconUpload', 'actions'),
  entry('IconDownload', 'actions'),
  entry('IconRefreshCw', 'actions'),
  entry('IconUndo2', 'actions', true),
  entry('IconRedo2', 'actions', true),
  entry('IconPlay', 'actions'),
  entry('IconShare2', 'actions'),
  entry('IconLink2', 'actions'),
  // navigation
  entry('IconArrowLeft', 'navigation', true),
  entry('IconArrowRight', 'navigation', true),
  entry('IconArrowUp', 'navigation'),
  entry('IconArrowDown', 'navigation'),
  entry('IconArrowUpDown', 'navigation'),
  entry('IconArrowUpRight', 'navigation', true),
  entry('IconChevronLeft', 'navigation', true),
  entry('IconChevronRight', 'navigation', true),
  entry('IconChevronUp', 'navigation'),
  entry('IconChevronDown', 'navigation'),
  entry('IconMoveLeft', 'navigation', true),
  entry('IconMoveRight', 'navigation', true),
  entry('IconMenu', 'navigation'),
  entry('IconMoreHorizontal', 'navigation'),
  entry('IconMoreVertical', 'navigation'),
  entry('IconHome', 'navigation'),
  entry('IconExternalLink', 'navigation', true),
  // status
  entry('IconInfo', 'status'),
  entry('IconCircleHelp', 'status'),
  entry('IconAlertCircle', 'status'),
  entry('IconAlertTriangle', 'status'),
  entry('IconCheckCircle', 'status'),
  entry('IconXCircle', 'status'),
  entry('IconLoader2', 'status'),
  entry('IconClock3', 'status'),
  entry('IconBadgeCheck', 'status'),
  entry('IconShieldCheck', 'status'),
  // data (tables and layout)
  entry('IconColumns3', 'data'),
  entry('IconColumns4', 'data'),
  entry('IconTable', 'data'),
  entry('IconTable2', 'data'),
  entry('IconPin', 'data'),
  entry('IconPinOff', 'data'),
  entry('IconGripVertical', 'data'),
  entry('IconLayoutGrid', 'data'),
  entry('IconList', 'data'),
  entry('IconPanelLeft', 'data'),
  entry('IconPanelRight', 'data'),
  entry('IconFilter', 'data'),
  entry('IconSlidersHorizontal', 'data'),
  // forms
  entry('IconCalendar', 'forms'),
  entry('IconEye', 'forms'),
  entry('IconEyeOff', 'forms'),
  // files
  entry('IconPaperclip', 'files'),
  entry('IconFile', 'files'),
  entry('IconFileSpreadsheet', 'files'),
  entry('IconImage', 'files'),
  entry('IconFileText', 'files'),
  entry('IconFolderOpen', 'files'),
  // communication
  entry('IconMail', 'communication'),
  entry('IconPhone', 'communication'),
  entry('IconBell', 'communication'),
  entry('IconInbox', 'communication'),
  entry('IconMessagesSquare', 'communication'),
  // system (including security and appearance)
  entry('IconSearch', 'system'),
  entry('IconSettings', 'system'),
  entry('IconUser', 'system'),
  entry('IconUsers', 'system'),
  entry('IconCircleUserRound', 'system'),
  entry('IconLock', 'system'),
  entry('IconSparkles', 'system'),
  entry('IconWandSparkles', 'system'),
  entry('IconLanguages', 'system'),
  entry('IconMonitor', 'system'),
  entry('IconMoon', 'system'),
  entry('IconSun', 'system'),
  entry('IconRocket', 'system'),
  entry('IconBoxes', 'system')
] as const satisfies ReadonlyArray<IconCatalogEntry>;

/** Export name of a catalog icon. */
export type IconCatalogName = (typeof ICON_CATALOG)[number]['name'];

/** Number of icons in the catalog. */
export const ICON_CATALOG_COUNT = ICON_CATALOG.length;

const catalogByName: ReadonlyMap<string, IconCatalogEntry> = new Map(ICON_CATALOG.map((item) => [item.name, item]));

/**
 * Finds the metadata of an icon by its export name.
 *
 * @param name - Export name, for example IconPlus.
 * @returns The entry, or undefined for an unknown name.
 * @example getIconCatalogEntry('IconPlus')?.category // 'actions'
 */
export const getIconCatalogEntry = (name: string): IconCatalogEntry | undefined => catalogByName.get(name);

/**
 * Lists the icons of one category.
 *
 * @param category - A value of ICON_CATALOG_CATEGORIES.
 * @returns The entries of the category.
 * @example getIconCatalogEntriesByCategory('status')
 */
export const getIconCatalogEntriesByCategory = (category: IconCatalogCategory): ReadonlyArray<IconCatalogEntry> =>
  ICON_CATALOG.filter((item) => item.category === category);
