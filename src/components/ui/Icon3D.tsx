import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Icon3DName } from "./icon3d-manifest";

/**
 * Semi-3D feature icon from BridgeOne's original raster family
 * (public/assets/icons/<group>/<name>.webp, 160px source for crisp 2x display).
 */
export function Icon3D({ name, size = 40, className, label }: { name: Icon3DName; size?: number; className?: string; label?: string }) {
  return (
    <Image
      src={`/assets/icons/${name}.webp`}
      width={size}
      height={size}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      unoptimized
      draggable={false}
      className={cn("pointer-events-none shrink-0 select-none", className)}
    />
  );
}

/** Icon3D seated in a sharp tile (6px radius). */
export function IconTile({ name, size = 44, icon = 30, className }: { name: Icon3DName; size?: number; icon?: number; className?: string }) {
  return (
    <span className={cn("icon-tile shrink-0", className)} style={{ width: size, height: size }}>
      <Icon3D name={name} size={icon} />
    </span>
  );
}
