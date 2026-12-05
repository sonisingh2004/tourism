import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Badge from "@/components/ui/Badge";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumbs = [],
  badge,
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-brand-secondary-dark pt-32 pb-14 text-white sm:pt-36 sm:pb-20">
      {image ? (
        <>
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary-dark via-brand-secondary to-surface-dark" />
      )}

      <div className="container-tourism relative z-10 space-y-5">
        {breadcrumbs.length > 0 ? (
          <Breadcrumbs items={breadcrumbs} theme="dark" />
        ) : null}

        <div className="max-w-3xl space-y-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {eyebrow ? (
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-ochre">
                {eyebrow}
              </span>
            ) : null}
            {badge ? <Badge variant="dark">{badge}</Badge> : null}
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </div>

        {children ? <div className="pt-2">{children}</div> : null}
      </div>
    </section>
  );
}
