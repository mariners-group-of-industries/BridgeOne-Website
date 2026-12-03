import Image from "next/image";
import Link from "next/link";

interface BridgeOneLogoProps {
  variant?: "colored" | "black" | "white" | "icon-only";
  className?: string;
}

const LOGO_SOURCES: Record<NonNullable<BridgeOneLogoProps["variant"]>, string> = {
  colored: "/brand/logo-color.png",
  black: "/logo-black.png",
  white: "/brand/logo-white.png",
  "icon-only": "/app-icon.png",
};

export function BridgeOneLogo({ variant = "colored", className = "" }: BridgeOneLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center rounded-lg transition-opacity hover:opacity-90 ${className}`}
      aria-label="BridgeOne home"
    >
      <Image
        src={LOGO_SOURCES[variant]}
        alt="BridgeOne"
        width={175}
        height={36}
        loading="eager"
        className="h-8 w-auto object-contain sm:h-9"
      />
    </Link>
  );
}
