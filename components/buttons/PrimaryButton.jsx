import Link from "next/link";

const baseClassName =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-night bg-coral border-2 border-amber transition-all duration-300 hover:bg-[#ff5252] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-night disabled:cursor-not-allowed disabled:opacity-50";

export default function PrimaryButton({
  children,
  href,
  type = "button",
  onClick,
  disabled = false,
  className = "",
  icon: Icon,
  ariaLabel,
}) {
  const classes = `${baseClassName} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        prefetch={false}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
      >
        {Icon && <Icon aria-hidden="true" />}
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  );
}
