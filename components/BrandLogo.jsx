import Image from "next/image";
import Link from "next/link";

/**
 * Shared Mounjet brand mark.
 * The source artwork is expected at /public/logo.png (676 × 690 px).
 * CSS keeps the original near-square aspect ratio with object-fit: contain.
 */
export default function BrandLogo({
  href = "/",
  subtitle = "SEMBALUN",
  className = "",
  priority = false,
}) {
  const classes = ["brand", className].filter(Boolean).join(" ");

  return (
    <Link href={href} className={classes} aria-label="Mounjet Sembalun">
      <Image
        src="/logo.png"
        alt="Logo Mounjet Sembalun"
        width={676}
        height={690}
        className="brand-logo"
        priority={priority}
      />
      <span className="brand-name">
        <strong>MOUNJET</strong>
        <small>{subtitle}</small>
      </span>
    </Link>
  );
}
