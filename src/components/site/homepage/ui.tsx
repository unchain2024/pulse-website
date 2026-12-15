import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import s from "./ui.module.css";

/**
 * Rich-text tags shared by every homepage message:
 *   <g>…</g>    green highlight inside a heading
 *   <b>…</b>    bold
 *   <br></br>   line break (next-intl has no self-closing form)
 */
export const richTags = {
  g: (chunks: ReactNode) => <span className={s.hl}>{chunks}</span>,
  b: (chunks: ReactNode) => <strong>{chunks}</strong>,
  br: () => <br />,
};

export function cx(...names: Array<string | false | null | undefined>) {
  return names.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx(s.container, className)}>{children}</div>;
}

type HeadingLevel = "h1" | "h2" | "h3";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: Tag = "h2",
  align = "center",
  className,
  titleClassName,
  maxWidth,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  as?: HeadingLevel;
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
  maxWidth?: number;
}) {
  return (
    <div
      className={cx(s.heading, align === "left" && s.headingLeft, className)}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {eyebrow ? <p className={s.eyebrow}>{eyebrow}</p> : null}
      <Tag className={cx(s.title, titleClassName)}>{title}</Tag>
      {subtitle ? <p className={s.subtitle}>{subtitle}</p> : null}
    </div>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  // Figma icon "arrow-right" (3463:404482), drawn in currentColor so it follows the button text.
  return (
    <svg className={cx(s.btnArrow, className)} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.16667 10H15.8333M10 15.8333L15.8333 10L10 4.16667"
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type ButtonVariant = "primary" | "secondary" | "inverse" | "outlineInverse";

export function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  arrow = false,
  full = false,
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "lg";
  arrow?: boolean;
  full?: boolean;
  className?: string;
  external?: boolean;
}) {
  const classes = cx(s.btn, s[size], s[variant], full && s.full, className);
  const inner = (
    <>
      <span className={s.btnLabel}>{children}</span>
      {arrow ? <ArrowRight /> : null}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("#")) {
    return (
      <a className={classes} href={href}>
        {inner}
      </a>
    );
  }
  return (
    <Link className={classes} href={href}>
      {inner}
    </Link>
  );
}

/** "Available on  Mac  Windows  Browser" */
export function AvailableOn({
  tone = "default",
  size = "md",
  className,
}: {
  tone?: "default" | "onDark";
  size?: "md" | "sm";
  className?: string;
}) {
  const t = useTranslations("site.homepage.common");
  return (
    <div
      className={cx(s.available, size === "sm" && s.availableSm, tone === "onDark" && s.availableOnDark, className)}
    >
      <span>{t("availableOn")}</span>
      <span className={s.availableItem}>
        <img className={s.availableIcon} src="/assets/home/icon-apple.svg" alt="" width={14} height={14} />
        {t("mac")}
      </span>
      <span className={s.availableItem}>
        <img className={s.availableIcon} src="/assets/home/icon-windows.svg" alt="" width={14} height={14} />
        {t("windows")}
      </span>
      <span className={s.availableItem}>
        <img className={s.availableIcon} src="/assets/home/icon-globe.svg" alt="" width={14} height={14} />
        {t("browser")}
      </span>
    </div>
  );
}

export { s as uiStyles };
