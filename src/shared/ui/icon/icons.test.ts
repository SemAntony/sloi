import { describe, expect, it } from 'vitest';
import { ICON_CATALOG, getIconCatalogEntriesByCategory } from './icon-catalog';
import * as icons from './icons';
import {
  ICON_LIBRARY,
  ICON_LIBRARY_FLAT,
  ICON_LIBRARY_CATEGORIES,
  ICON_LIBRARY_COUNT,
  IconArrowUpRight,
  IconBoxes,
  IconCircleUserRound,
  IconFile,
  IconFileSpreadsheet,
  IconImage,
  IconInbox,
  IconLanguages,
  IconLock,
  IconMessagesSquare,
  IconMonitor,
  IconMoon,
  IconPaperclip,
  IconPlay,
  IconRocket,
  IconSearch,
  IconSlidersHorizontal,
  IconSun
} from './icons';

// Public icon names that shipped before the catalog was extended (ROADMAP I2). Removing or renaming any of
// them is a breaking change for consumers, so the list is pinned here.
const BASELINE_ICON_NAMES = [
  'AlertCircle', 'AlertTriangle', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowUpDown', 'BadgeCheck',
  'Bell', 'Calendar', 'Check', 'CheckCircle', 'ChevronDown', 'ChevronLeft', 'ChevronRight', 'ChevronUp', 'CircleHelp',
  'Clipboard', 'Clock3', 'Columns3', 'Columns4', 'Copy', 'Download', 'ExternalLink', 'Eye', 'EyeOff', 'FileText',
  'Filter', 'FolderOpen', 'GripVertical', 'Home', 'Info', 'LayoutGrid', 'Link2', 'List', 'Loader2', 'Mail', 'Menu',
  'Minus', 'MoreHorizontal', 'MoreVertical', 'MoveLeft', 'MoveRight', 'PanelLeft', 'PanelRight', 'PenSquare', 'Phone',
  'Pin', 'PinOff', 'Plus', 'Redo2', 'RefreshCw', 'Save', 'Search', 'Settings', 'Share2', 'ShieldCheck', 'Sparkles',
  'Table', 'Table2', 'Trash2', 'Undo2', 'Upload', 'User', 'Users', 'WandSparkles', 'X', 'XCircle'
].map((name) => `Icon${name}`);

// Icons added in I2, each backed by a consumer or a kit component scenario (see the evidence registry).
const ADDED_ICONS_BY_CATEGORY = {
  actions: ['IconPlay'],
  navigation: ['IconArrowUpRight'],
  data: ['IconSlidersHorizontal'],
  system: ['IconBoxes', 'IconCircleUserRound', 'IconLanguages', 'IconLock', 'IconMonitor', 'IconMoon', 'IconRocket', 'IconSun'],
  files: ['IconFile', 'IconFileSpreadsheet', 'IconImage', 'IconPaperclip'],
  communication: ['IconInbox', 'IconMessagesSquare']
} as const;

const namesOf = (category: (typeof ICON_LIBRARY_CATEGORIES)[number]) =>
  ICON_LIBRARY[category].map((entry) => entry.name);

describe('Icon curated library', () => {
  it('stays within the working range of the iconography policy', () => {
    expect(ICON_LIBRARY_COUNT).toBeGreaterThanOrEqual(60);
    expect(ICON_LIBRARY_COUNT).toBeLessThanOrEqual(90);
  });

  it('keeps icon names unique across categories', () => {
    const names = ICON_LIBRARY_CATEGORIES.flatMap(namesOf);
    expect(new Set(names).size).toBe(names.length);
  });

  it('exposes icon aliases for consumer imports', () => {
    expect(IconSearch).toBeDefined();
  });

  it('keeps every icon that shipped in the baseline (no removals or renames)', () => {
    const names = new Set(ICON_LIBRARY_CATEGORIES.flatMap(namesOf));

    expect(BASELINE_ICON_NAMES.filter((name) => !names.has(name))).toEqual([]);
  });

  it('keeps the baseline categories first and appends forms, files and communication', () => {
    expect(ICON_LIBRARY_CATEGORIES).toEqual([
      'actions',
      'navigation',
      'status',
      'data',
      'system',
      'forms',
      'files',
      'communication'
    ]);
  });

  it('derives the library from the server-readable catalog (same names, categories and RTL flags)', () => {
    for (const category of ICON_LIBRARY_CATEGORIES) {
      expect(
        ICON_LIBRARY[category].map(({ name, mirrorInRtl }) => ({ name, mirrorInRtl })),
        `${category} differs from the catalog`
      ).toEqual(
        getIconCatalogEntriesByCategory(category).map(({ name, mirrorInRtl }) => ({ name, mirrorInRtl }))
      );
    }
  });

  it('binds a component and a public Icon* alias to every catalog entry', () => {
    const exported = icons as Record<string, unknown>;

    for (const { name } of ICON_CATALOG) {
      expect(exported[name], `${name} is not exported from icons.ts`).toBeDefined();
    }
    for (const entry of ICON_LIBRARY_FLAT) {
      expect(exported[entry.name]).toBe(entry.icon);
    }
  });

  it('adds the icons backed by consumer and component scenarios, each in exactly one category', () => {
    for (const [category, added] of Object.entries(ADDED_ICONS_BY_CATEGORY)) {
      const names = namesOf(category as (typeof ICON_LIBRARY_CATEGORIES)[number]);

      for (const name of added) {
        expect(names, `${name} should be in ${category}`).toContain(name);
      }
    }

    const addedCount = Object.values(ADDED_ICONS_BY_CATEGORY).reduce((sum, names) => sum + names.length, 0);
    expect(ICON_LIBRARY_COUNT).toBe(BASELINE_ICON_NAMES.length + addedCount);
  });

  it('exports an Icon* alias for every added icon', () => {
    for (const alias of [
      IconArrowUpRight,
      IconBoxes,
      IconCircleUserRound,
      IconFile,
      IconFileSpreadsheet,
      IconImage,
      IconInbox,
      IconLanguages,
      IconLock,
      IconMessagesSquare,
      IconMonitor,
      IconMoon,
      IconPaperclip,
      IconPlay,
      IconRocket,
      IconSlidersHorizontal,
      IconSun
    ]) {
      expect(alias).toBeDefined();
    }
  });
});
