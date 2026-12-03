/**
 * BridgeOne glyph set — original raster artwork (scripts/icons), served as a
 * single cached WebP sprite and painted with CSS masks so glyphs inherit
 * `currentColor` (hover, focus and theme colours keep working).
 * Named exports mirror the former icon API so call sites stay unchanged.
 */
import type { CSSProperties, HTMLAttributes } from "react";
import { GLYPH_ATLAS, GLYPH_INDEX, type GlyphName } from "./glyph-atlas";

export type GlyphProps = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  /** Accepted for API compatibility; glyph weight is fixed by the artwork. */
  strokeWidth?: number;
  size?: number;
};
export type GlyphIcon = (props: GlyphProps) => React.JSX.Element;
/** @deprecated alias kept for older call sites */
export type LucideIcon = GlyphIcon;

export function glyphStyle(name: GlyphName): CSSProperties {
  const i = GLYPH_INDEX[name];
  const { cols, rows, src } = GLYPH_ATLAS;
  const col = i % cols;
  const row = Math.floor(i / cols);
  const mask = `url(${src})`;
  const size = `${cols * 100}% ${rows * 100}%`;
  const pos = `${(col / (cols - 1)) * 100}% ${(row / (rows - 1)) * 100}%`;
  return {
    WebkitMaskImage: mask,
    maskImage: mask,
    WebkitMaskSize: size,
    maskSize: size,
    WebkitMaskPosition: pos,
    maskPosition: pos,
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}

export function Glyph({ name, className, style, size, strokeWidth, ...rest }: GlyphProps & { name: GlyphName }) {
  void strokeWidth;
  const label = rest["aria-label"];
  return (
    <span
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      {...rest}
      className={["glyph", className].filter(Boolean).join(" ")}
      style={{ ...glyphStyle(name), ...(size ? { width: size, height: size } : null), ...style }}
    />
  );
}

function make(name: GlyphName): GlyphIcon {
  const C = (props: GlyphProps) => <Glyph name={name} {...props} />;
  C.displayName = `Glyph(${name})`;
  return C;
}

export const AlertCircle = make("alert-circle");
export const ArrowDownLeft = make("arrow-down-left");
export const ArrowRight = make("arrow-right");
export const ArrowUp = make("arrow-up");
export const ArrowUpRight = make("arrow-up-right");
export const BadgeCheck = make("check-circle");
export const Banknote = make("banknote");
export const BarChart3 = make("bar-chart");
export const Bell = make("bell");
export const BellRing = make("bell");
export const Box = make("box");
export const Boxes = make("box");
export const Braces = make("braces");
export const Briefcase = make("briefcase");
export const Building2 = make("building");
export const CalendarCheck = make("calendar");
export const CalendarClock = make("calendar");
export const CalendarDays = make("calendar");
export const CalendarX2 = make("calendar-x");
export const Check = make("check");
export const CheckCircle2 = make("check-circle");
export const ChevronDown = make("chevron-down");
export const ChevronRight = make("chevron-right");
export const ClipboardCheck = make("clipboard");
export const ClipboardList = make("clipboard");
export const Clock = make("clock");
export const Clock3 = make("clock");
export const Cloud = make("cloud");
export const Code2 = make("code");
export const Compass = make("compass");
export const Copy = make("copy");
export const Cpu = make("cpu");
export const Database = make("database");
export const ExternalLink = make("arrow-up-right");
export const EyeOff = make("eye-off");
export const Factory = make("factory");
export const FileSignature = make("file-signature");
export const FileSpreadsheet = make("sheet");
export const FileText = make("file");
export const FileWarning = make("file-alert");
export const Fingerprint = make("id");
export const GitBranch = make("branch");
export const Globe = make("globe");
export const Handshake = make("link");
export const Inbox = make("inbox");
export const KanbanSquare = make("kanban");
export const Landmark = make("landmark");
export const Languages = make("globe");
export const Layers = make("layers");
export const Layers3 = make("layers");
export const Layout = make("layout");
export const LayoutDashboard = make("grid");
export const LineChart = make("line-chart");
export const Loader2 = make("spinner");
export const Lock = make("lock");
export const Mail = make("mail");
export const MapPin = make("map-pin");
export const Maximize2 = make("maximize");
export const Menu = make("menu");
export const MessageCircle = make("chat");
export const MessageSquareText = make("chat");
export const Monitor = make("monitor");
export const MonitorPlay = make("monitor-play");
export const MonitorSmartphone = make("monitor");
export const PackageCheck = make("box");
export const PackageX = make("box");
export const Palette = make("palette");
export const Pause = make("pause");
export const Phone = make("phone");
export const PhoneCall = make("phone");
export const Play = make("play");
export const Plus = make("plus");
export const Receipt = make("receipt");
export const RefreshCw = make("refresh");
export const RotateCcw = make("restart");
export const Route = make("route");
export const Search = make("search");
export const Send = make("send");
export const Server = make("server");
export const Sheet = make("sheet");
export const ShieldCheck = make("shield");
export const Ship = make("ship");
export const ShoppingCart = make("cart");
export const Smartphone = make("smartphone");
export const Sparkles = make("sparkle");
export const Store = make("store");
export const Target = make("target");
export const TrendingDown = make("trending-down");
export const TrendingUp = make("trending-up");
export const TriangleAlert = make("alert");
export const Trophy = make("trophy");
export const Truck = make("truck");
export const UserPlus = make("user-plus");
export const UserX = make("user-x");
export const Users = make("users");
export const UsersRound = make("users");
export const Video = make("video");
export const Wallet = make("wallet");
export const Workflow = make("workflow");
export const X = make("x");
export const Zap = make("zap");
export const Sun = make("sun");
export const Moon = make("moon");
