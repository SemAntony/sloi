import type { LucideIcon } from 'lucide-react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpDown,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Boxes,
  Calendar,
  Check,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  CircleUserRound,
  Clipboard,
  Clock3,
  Columns3,
  Columns4,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  File,
  FileSpreadsheet,
  FileText,
  Filter,
  FolderOpen,
  GripVertical,
  Home,
  Image,
  Inbox,
  Info,
  Languages,
  LayoutGrid,
  Link2,
  List,
  Loader2,
  Lock,
  Mail,
  Menu,
  MessagesSquare,
  Minus,
  Monitor,
  Moon,
  MoreHorizontal,
  MoreVertical,
  MoveLeft,
  MoveRight,
  PanelLeft,
  PanelRight,
  Paperclip,
  PenSquare,
  Phone,
  Pin,
  PinOff,
  Play,
  Plus,
  Redo2,
  RefreshCw,
  Rocket,
  Save,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Table,
  Table2,
  Trash2,
  Undo2,
  Upload,
  User,
  Users,
  WandSparkles,
  X,
  XCircle
} from 'lucide-react';
import { ICON_CATALOG, ICON_CATALOG_CATEGORIES, type IconCatalogName } from './icon-catalog';

/**
 * `IconAlertCircle` is an icon: exclamation mark in a circle, for errors and important notes.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconAlertCircle} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconAlertCircle: LucideIcon = AlertCircle;

/**
 * `IconAlertTriangle` is an icon: warning triangle.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconAlertTriangle} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconAlertTriangle: LucideIcon = AlertTriangle;

/**
 * `IconArrowDown` is an icon: arrow pointing down.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowDown} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowDown: LucideIcon = ArrowDown;

/**
 * `IconArrowLeft` is an icon: arrow pointing left, often "back".
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowLeft} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowLeft: LucideIcon = ArrowLeft;

/**
 * `IconArrowRight` is an icon: arrow pointing right, often "next".
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowRight} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowRight: LucideIcon = ArrowRight;

/**
 * `IconArrowUp` is an icon: arrow pointing up.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowUp} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowUp: LucideIcon = ArrowUp;

/**
 * `IconArrowUpDown` is an icon: up and down arrows, often for sorting.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowUpDown} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowUpDown: LucideIcon = ArrowUpDown;

/**
 * `IconArrowUpRight` is an icon: arrow pointing up and right, often for opening a link.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconArrowUpRight} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconArrowUpRight: LucideIcon = ArrowUpRight;

/**
 * `IconBadgeCheck` is an icon: badge with a check mark, for verified items.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconBadgeCheck} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconBadgeCheck: LucideIcon = BadgeCheck;

/**
 * `IconBell` is an icon: bell, for notifications.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconBell} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconBell: LucideIcon = Bell;

/**
 * `IconBoxes` is an icon: stacked boxes, for products or modules.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconBoxes} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconBoxes: LucideIcon = Boxes;

/**
 * `IconCalendar` is an icon: calendar.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCalendar} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCalendar: LucideIcon = Calendar;

/**
 * `IconCheck` is an icon: check mark.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCheck} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCheck: LucideIcon = Check;

/**
 * `IconCheckCircle` is an icon: check mark in a circle, for success.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCheckCircle} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCheckCircle: LucideIcon = CheckCircle;

/**
 * `IconChevronDown` is an icon: chevron pointing down, for expanding.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconChevronDown} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconChevronDown: LucideIcon = ChevronDown;

/**
 * `IconChevronLeft` is an icon: chevron pointing left.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconChevronLeft} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconChevronLeft: LucideIcon = ChevronLeft;

/**
 * `IconChevronRight` is an icon: chevron pointing right.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconChevronRight} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconChevronRight: LucideIcon = ChevronRight;

/**
 * `IconChevronUp` is an icon: chevron pointing up, for collapsing.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconChevronUp} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconChevronUp: LucideIcon = ChevronUp;

/**
 * `IconCircleHelp` is an icon: question mark in a circle, for help.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCircleHelp} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCircleHelp: LucideIcon = CircleHelp;

/**
 * `IconCircleUserRound` is an icon: person in a circle, for an account.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCircleUserRound} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCircleUserRound: LucideIcon = CircleUserRound;

/**
 * `IconClipboard` is an icon: clipboard.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconClipboard} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconClipboard: LucideIcon = Clipboard;

/**
 * `IconClock3` is an icon: clock showing three, for time.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconClock3} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconClock3: LucideIcon = Clock3;

/**
 * `IconColumns3` is an icon: three columns.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconColumns3} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconColumns3: LucideIcon = Columns3;

/**
 * `IconColumns4` is an icon: four columns.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconColumns4} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconColumns4: LucideIcon = Columns4;

/**
 * `IconCopy` is an icon: two overlapping sheets, for copying.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconCopy} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconCopy: LucideIcon = Copy;

/**
 * `IconDownload` is an icon: arrow into a tray, for downloading.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconDownload} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconDownload: LucideIcon = Download;

/**
 * `IconExternalLink` is an icon: arrow leaving a box, for links to another site.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconExternalLink} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconExternalLink: LucideIcon = ExternalLink;

/**
 * `IconEye` is an icon: open eye, for showing content.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconEye} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconEye: LucideIcon = Eye;

/**
 * `IconEyeOff` is an icon: crossed-out eye, for hiding content.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconEyeOff} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconEyeOff: LucideIcon = EyeOff;

/**
 * `IconFile` is an icon: blank document.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconFile} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconFile: LucideIcon = File;

/**
 * `IconFileSpreadsheet` is an icon: spreadsheet document.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconFileSpreadsheet} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconFileSpreadsheet: LucideIcon = FileSpreadsheet;

/**
 * `IconFileText` is an icon: text document.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconFileText} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconFileText: LucideIcon = FileText;

/**
 * `IconFilter` is an icon: funnel, for filtering.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconFilter} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconFilter: LucideIcon = Filter;

/**
 * `IconFolderOpen` is an icon: open folder.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconFolderOpen} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconFolderOpen: LucideIcon = FolderOpen;

/**
 * `IconGripVertical` is an icon: vertical grip dots, for drag handles.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconGripVertical} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconGripVertical: LucideIcon = GripVertical;

/**
 * `IconHome` is an icon: house, for the home page.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconHome} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconHome: LucideIcon = Home;

/**
 * `IconImage` is an icon: picture.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconImage} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconImage: LucideIcon = Image;

/**
 * `IconInbox` is an icon: inbox tray.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconInbox} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconInbox: LucideIcon = Inbox;

/**
 * `IconInfo` is an icon: letter i in a circle, for information.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconInfo} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconInfo: LucideIcon = Info;

/**
 * `IconLanguages` is an icon: language characters, for choosing a language.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconLanguages} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconLanguages: LucideIcon = Languages;

/**
 * `IconLayoutGrid` is an icon: grid of blocks, for a grid view.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconLayoutGrid} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconLayoutGrid: LucideIcon = LayoutGrid;

/**
 * `IconLink2` is an icon: two chain links, for a hyperlink.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconLink2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconLink2: LucideIcon = Link2;

/**
 * `IconList` is an icon: list lines, for a list view.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconList} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconList: LucideIcon = List;

/**
 * `IconLoader2` is an icon: open ring, for loading (add your own rotation).
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconLoader2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconLoader2: LucideIcon = Loader2;

/**
 * `IconLock` is an icon: padlock.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconLock} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconLock: LucideIcon = Lock;

/**
 * `IconMail` is an icon: envelope.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMail} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMail: LucideIcon = Mail;

/**
 * `IconMenu` is an icon: three horizontal lines, for a menu.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMenu} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMenu: LucideIcon = Menu;

/**
 * `IconMessagesSquare` is an icon: two message bubbles, for chats.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMessagesSquare} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMessagesSquare: LucideIcon = MessagesSquare;

/**
 * `IconMinus` is an icon: minus sign.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMinus} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMinus: LucideIcon = Minus;

/**
 * `IconMonitor` is an icon: computer screen, for the system theme.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMonitor} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMonitor: LucideIcon = Monitor;

/**
 * `IconMoon` is an icon: crescent moon, for the dark theme.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMoon} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMoon: LucideIcon = Moon;

/**
 * `IconMoreHorizontal` is an icon: three horizontal dots, for more actions.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMoreHorizontal} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMoreHorizontal: LucideIcon = MoreHorizontal;

/**
 * `IconMoreVertical` is an icon: three vertical dots, for more actions.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMoreVertical} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMoreVertical: LucideIcon = MoreVertical;

/**
 * `IconMoveLeft` is an icon: long arrow pointing left.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMoveLeft} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMoveLeft: LucideIcon = MoveLeft;

/**
 * `IconMoveRight` is an icon: long arrow pointing right.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconMoveRight} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconMoveRight: LucideIcon = MoveRight;

/**
 * `IconPanelLeft` is an icon: window with a left panel, for a sidebar.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPanelLeft} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPanelLeft: LucideIcon = PanelLeft;

/**
 * `IconPanelRight` is an icon: window with a right panel.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPanelRight} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPanelRight: LucideIcon = PanelRight;

/**
 * `IconPaperclip` is an icon: paperclip, for attachments.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPaperclip} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPaperclip: LucideIcon = Paperclip;

/**
 * `IconPenSquare` is an icon: pen over a square, for editing.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPenSquare} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPenSquare: LucideIcon = PenSquare;

/**
 * `IconPhone` is an icon: telephone handset.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPhone} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPhone: LucideIcon = Phone;

/**
 * `IconPin` is an icon: pushpin, for pinning.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPin} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPin: LucideIcon = Pin;

/**
 * `IconPinOff` is an icon: crossed-out pushpin, for unpinning.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPinOff} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPinOff: LucideIcon = PinOff;

/**
 * `IconPlay` is an icon: play triangle.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPlay} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPlay: LucideIcon = Play;

/**
 * `IconPlus` is an icon: plus sign, for adding.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconPlus} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconPlus: LucideIcon = Plus;

/**
 * `IconRedo2` is an icon: curved arrow forward, for redo.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconRedo2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconRedo2: LucideIcon = Redo2;

/**
 * `IconRefreshCw` is an icon: circular arrows, for refreshing.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconRefreshCw} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconRefreshCw: LucideIcon = RefreshCw;

/**
 * `IconRocket` is an icon: rocket, for launching.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconRocket} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconRocket: LucideIcon = Rocket;

/**
 * `IconSave` is an icon: floppy disk, for saving.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSave} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSave: LucideIcon = Save;

/**
 * `IconSearch` is an icon: magnifying glass.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSearch} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSearch: LucideIcon = Search;

/**
 * `IconSettings` is an icon: gear.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSettings} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSettings: LucideIcon = Settings;

/**
 * `IconShare2` is an icon: connected nodes, for sharing.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconShare2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconShare2: LucideIcon = Share2;

/**
 * `IconShieldCheck` is an icon: shield with a check mark, for security.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconShieldCheck} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconShieldCheck: LucideIcon = ShieldCheck;

/**
 * `IconSlidersHorizontal` is an icon: sliders, for adjustments.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSlidersHorizontal} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSlidersHorizontal: LucideIcon = SlidersHorizontal;

/**
 * `IconSparkles` is an icon: sparkles, for new or AI features.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSparkles} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSparkles: LucideIcon = Sparkles;

/**
 * `IconSun` is an icon: sun, for the light theme.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconSun} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconSun: LucideIcon = Sun;

/**
 * `IconTable` is an icon: table grid.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconTable} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconTable: LucideIcon = Table;

/**
 * `IconTable2` is an icon: table with a header row and column.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconTable2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconTable2: LucideIcon = Table2;

/**
 * `IconTrash2` is an icon: trash can, for deleting.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconTrash2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconTrash2: LucideIcon = Trash2;

/**
 * `IconUndo2` is an icon: curved arrow back, for undo.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Flip it in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconUndo2} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconUndo2: LucideIcon = Undo2;

/**
 * `IconUpload` is an icon: arrow out of a tray, for uploading.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconUpload} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconUpload: LucideIcon = Upload;

/**
 * `IconUser` is an icon: single person.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconUser} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconUser: LucideIcon = User;

/**
 * `IconUsers` is an icon: group of people.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconUsers} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconUsers: LucideIcon = Users;

/**
 * `IconWandSparkles` is an icon: magic wand, for automatic actions.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconWandSparkles} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconWandSparkles: LucideIcon = WandSparkles;

/**
 * `IconX` is an icon: cross, for closing and removing.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconX} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconX: LucideIcon = X;

/**
 * `IconXCircle` is an icon: cross in a circle, for failure.
 *
 * ## Features
 * - Lucide glyph drawn with the current text color
 * - Looks the same in right-to-left layouts
 *
 * ## Examples
 * ```tsx
 * <Icon icon={IconXCircle} />
 * ```
 *
 * ### Props
 * - `size` - Size in px (`number`, defaults to `24`); through `Icon` use `sm`, `md` or `lg`
 * - `strokeWidth` - Line width (`number`)
 * - Native `<svg>` attributes
 *
 * ### Returns
 * - An `<svg>`; `ref` points to it
 */
export const IconXCircle: LucideIcon = XCircle;

/** One icon of {@link ICON_LIBRARY}. */
export type IconLibraryEntry = {
  /** Export name of the icon. */
  name: string;
  /** Icon component to pass to `Icon`. */
  icon: LucideIcon;
  /** Flip horizontally in right-to-left layouts (see `IconCatalogEntry.mirrorInRtl`). */
  mirrorInRtl: boolean;
};

// The catalog (`icon-catalog.ts`) is the source of truth for names, categories and RTL flags; this map only binds
// names to Lucide components. `satisfies` makes TypeScript fail when the two drift apart (missing or extra name).
const ICON_COMPONENTS = {
  IconAlertCircle: AlertCircle,
  IconAlertTriangle: AlertTriangle,
  IconArrowDown: ArrowDown,
  IconArrowLeft: ArrowLeft,
  IconArrowRight: ArrowRight,
  IconArrowUp: ArrowUp,
  IconArrowUpDown: ArrowUpDown,
  IconArrowUpRight: ArrowUpRight,
  IconBadgeCheck: BadgeCheck,
  IconBell: Bell,
  IconBoxes: Boxes,
  IconCalendar: Calendar,
  IconCheck: Check,
  IconCheckCircle: CheckCircle,
  IconChevronDown: ChevronDown,
  IconChevronLeft: ChevronLeft,
  IconChevronRight: ChevronRight,
  IconChevronUp: ChevronUp,
  IconCircleHelp: CircleHelp,
  IconCircleUserRound: CircleUserRound,
  IconClipboard: Clipboard,
  IconClock3: Clock3,
  IconColumns3: Columns3,
  IconColumns4: Columns4,
  IconCopy: Copy,
  IconDownload: Download,
  IconExternalLink: ExternalLink,
  IconEye: Eye,
  IconEyeOff: EyeOff,
  IconFile: File,
  IconFileSpreadsheet: FileSpreadsheet,
  IconFileText: FileText,
  IconFilter: Filter,
  IconFolderOpen: FolderOpen,
  IconGripVertical: GripVertical,
  IconHome: Home,
  IconImage: Image,
  IconInbox: Inbox,
  IconInfo: Info,
  IconLanguages: Languages,
  IconLayoutGrid: LayoutGrid,
  IconLink2: Link2,
  IconList: List,
  IconLoader2: Loader2,
  IconLock: Lock,
  IconMail: Mail,
  IconMenu: Menu,
  IconMessagesSquare: MessagesSquare,
  IconMinus: Minus,
  IconMonitor: Monitor,
  IconMoon: Moon,
  IconMoreHorizontal: MoreHorizontal,
  IconMoreVertical: MoreVertical,
  IconMoveLeft: MoveLeft,
  IconMoveRight: MoveRight,
  IconPanelLeft: PanelLeft,
  IconPanelRight: PanelRight,
  IconPaperclip: Paperclip,
  IconPenSquare: PenSquare,
  IconPhone: Phone,
  IconPin: Pin,
  IconPinOff: PinOff,
  IconPlay: Play,
  IconPlus: Plus,
  IconRedo2: Redo2,
  IconRefreshCw: RefreshCw,
  IconRocket: Rocket,
  IconSave: Save,
  IconSearch: Search,
  IconSettings: Settings,
  IconShare2: Share2,
  IconShieldCheck: ShieldCheck,
  IconSlidersHorizontal: SlidersHorizontal,
  IconSparkles: Sparkles,
  IconSun: Sun,
  IconTable: Table,
  IconTable2: Table2,
  IconTrash2: Trash2,
  IconUndo2: Undo2,
  IconUpload: Upload,
  IconUser: User,
  IconUsers: Users,
  IconWandSparkles: WandSparkles,
  IconX: X,
  IconXCircle: XCircle
} as const satisfies Record<IconCatalogName, LucideIcon>;

/** Category names of the icon library. */
export const ICON_LIBRARY_CATEGORIES = ICON_CATALOG_CATEGORIES;

/** One category of the icon library. */
export type IconLibraryCategory = (typeof ICON_LIBRARY_CATEGORIES)[number];

const toLibraryEntries = (category: IconLibraryCategory): ReadonlyArray<IconLibraryEntry> =>
  ICON_CATALOG.filter((entry) => entry.category === category).map(
    (entry): IconLibraryEntry => ({
      name: entry.name,
      icon: ICON_COMPONENTS[entry.name],
      mirrorInRtl: entry.mirrorInRtl
    })
  );

// Keys are spelled out so that adding a category to the catalog is a compile error until it is handled here.
/** Icons grouped by category. Client only; on the server use `ICON_CATALOG` from `@sloi/ui-kit/icon-catalog`. */
export const ICON_LIBRARY: Record<IconLibraryCategory, ReadonlyArray<IconLibraryEntry>> = {
  actions: toLibraryEntries('actions'),
  navigation: toLibraryEntries('navigation'),
  status: toLibraryEntries('status'),
  data: toLibraryEntries('data'),
  system: toLibraryEntries('system'),
  forms: toLibraryEntries('forms'),
  files: toLibraryEntries('files'),
  communication: toLibraryEntries('communication')
};

/** All icons of the library in one list. */
export const ICON_LIBRARY_FLAT = ICON_LIBRARY_CATEGORIES.flatMap((category) => ICON_LIBRARY[category]);
/** Number of icons in the library. */
export const ICON_LIBRARY_COUNT = ICON_LIBRARY_FLAT.length;
