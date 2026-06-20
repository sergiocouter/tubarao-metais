import type { LucideIcon } from "lucide-react";

type ContactCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  description?: string;
};

export function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  description,
}: ContactCardProps) {
  const shouldOpenNewTab = href?.startsWith("http");

  const content = (
    <>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-yellow text-brand-black shadow-sm">
        <Icon className="h-6 w-6" />
      </div>
      <div className="mt-5 min-w-0">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-red">
          {label}
        </p>
        <p className="mt-2 max-w-full text-base font-bold leading-7 text-brand-black [overflow-wrap:anywhere] sm:text-lg">
          {value}
        </p>
        {description ? (
          <p className="mt-2 max-w-full text-sm leading-7 text-brand-muted [overflow-wrap:anywhere]">
            {description}
          </p>
        ) : null}
      </div>
    </>
  );

  const className =
    "flex h-full min-w-0 overflow-hidden rounded-[1.75rem] border border-black/8 bg-white p-6 shadow-[0_18px_45px_rgba(17,17,17,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(17,17,17,0.14)]";

  if (href) {
    return (
      <a
        href={href}
        className={className}
        target={shouldOpenNewTab ? "_blank" : undefined}
        rel={shouldOpenNewTab ? "noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
