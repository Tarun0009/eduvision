import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import { companyName, homepage } from "@/content/homepage";
export default function HeroSection() {
  const { hero } = homepage;
  return (
    <section
      className={cx(
        "u-features-home-brief-home-hero [&.u-features-home-brief-home-hero]:relative",
        "[&.u-features-home-brief-home-hero]:isolate [&.u-features-home-brief-home-hero]:grid",
        "[&.u-features-home-brief-home-hero]:items-center [&.u-features-home-brief-home-hero]:[min-height:660px]",
        "[&.u-features-home-brief-home-hero]:py-18 [&.u-features-home-brief-home-hero]:[background:#092b45]",
        "[&.u-features-home-brief-home-hero]:[color:#fff] [&.u-features-home-brief-home-hero::after]:[content:'']",
        "[&.u-features-home-brief-home-hero::after]:absolute [&.u-features-home-brief-home-hero::after]:[inset:0]",
        "[&.u-features-home-brief-home-hero::after]:[z-index:-1]",
        "[&.u-features-home-brief-home-hero::after]:[background:linear-gradient(180deg,_#071e38b8_0%,_#071e38c7_48%,_#071e38d9_100%)]",
        "max-[800px]:[&.u-features-home-brief-home-hero]:[min-height:620px]",
        "max-[800px]:[&.u-features-home-brief-home-hero]:py-14",
        "max-[800px]:[&.u-features-home-brief-home-hero::after]:[background:linear-gradient(180deg,_#071e38c7,_#071e38d9)]",
        "max-[600px]:[&.u-features-home-brief-home-hero]:[min-height:0]",
        "max-[600px]:[&.u-features-home-brief-home-hero]:[padding-block:44px_48px]",
      )}
      aria-labelledby="home-title"
    >
      <div
        className={cx(
          "u-features-home-brief-home-heroImage [&.u-features-home-brief-home-heroImage]:absolute",
          "[&.u-features-home-brief-home-heroImage]:[inset:0] [&.u-features-home-brief-home-heroImage]:[z-index:-2]",
          "[&.u-features-home-brief-home-heroImage]:overflow-hidden",
        )}
      >
        <SiteImage
          className={cx(
            "u-features-home-brief-home-heroPhoto [&.u-features-home-brief-home-heroPhoto]:object-cover",
            "[&.u-features-home-brief-home-heroPhoto]:[object-position:50%_57%]",
            "max-[800px]:[&.u-features-home-brief-home-heroPhoto]:[object-position:50%_55%]",
          )}
          src="/images/students-campus.webp"
          alt="Students sharing ideas together on campus"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
          "u-features-home-brief-home-heroLayout [&.u-features-home-brief-home-heroLayout]:relative",
        )}
      >
        <div
          className={cx(
            "u-features-home-brief-home-heroCopy [&.u-features-home-brief-home-heroCopy]:[max-width:1000px]",
            "[&.u-features-home-brief-home-heroCopy]:mx-auto [&.u-features-home-brief-home-heroCopy]:text-center",
            "[&.u-features-home-brief-home-heroCopy_h1]:flex [&.u-features-home-brief-home-heroCopy_h1]:flex-wrap",
            "[&.u-features-home-brief-home-heroCopy_h1]:justify-center",
            "[&.u-features-home-brief-home-heroCopy_h1]:[column-gap:.22em]",
            "[&.u-features-home-brief-home-heroCopy_h1]:[max-width:980px]",
            "[&.u-features-home-brief-home-heroCopy_h1]:[margin:0_auto_26px]",
            "[&.u-features-home-brief-home-heroCopy_h1]:[font-size:clamp(2.75rem,_4.8vw,_4.375rem)]",
            "[&.u-features-home-brief-home-heroCopy_h1]:[line-height:1.08]",
            "[&.u-features-home-brief-home-heroCopy_h1]:[letter-spacing:-.045em]",
            "[&.u-features-home-brief-home-heroCopy_h1]:text-balance [&.u-features-home-brief-home-heroCopy_h1_span]:block",
            "[&.u-features-home-brief-home-heroCopy_h1_span:last-child]:[flex-basis:100%]",
            "[&.u-features-home-brief-home-heroCopy_h1_span:last-child]:[color:#b6e4dc]",
            "max-[800px]:[&.u-features-home-brief-home-heroCopy_h1]:[max-width:620px]",
            "max-[800px]:[&.u-features-home-brief-home-heroCopy_h1]:[font-size:clamp(2.5rem,_6.5vw,_3.5rem)]",
            "max-[600px]:[&.u-features-home-brief-home-heroCopy_h1]:[font-size:clamp(2.375rem,_10vw,_3.125rem)]",
            "max-[600px]:[&.u-features-home-brief-home-heroCopy_h1]:[line-height:1.09]",
            "max-[600px]:[&.u-features-home-brief-home-heroCopy_h1]:[margin-bottom:22px]",
          )}
        >
          <p
            className={cx(
              "u-features-home-brief-home-heroEyebrow [&.u-features-home-brief-home-heroEyebrow]:[color:#b6e4dc]",
              "[&.u-features-home-brief-home-heroEyebrow]:[font-size:.875rem]",
              "[&.u-features-home-brief-home-heroEyebrow]:font-semibold",
              "[&.u-features-home-brief-home-heroEyebrow]:[margin-bottom:22px]",
              "max-[600px]:[&.u-features-home-brief-home-heroEyebrow]:[font-size:.8125rem]",
              "max-[600px]:[&.u-features-home-brief-home-heroEyebrow]:mb-4",
            )}
          >
            {companyName}
          </p>
          <h1 id="home-title">
            {hero.title.split(/(?<=\.)\s+/).map((phrase, index) => (
              <span key={phrase}>
                {index > 0 ? " " : ""}
                {phrase}
              </span>
            ))}
          </h1>
          <p
            className={cx(
              "u-features-home-brief-home-heroIntroduction [&.u-features-home-brief-home-heroIntroduction]:[max-width:700px]",
              "[&.u-features-home-brief-home-heroIntroduction]:[color:#f1f6f8]",
              "[&.u-features-home-brief-home-heroIntroduction]:[font-size:1.125rem]",
              "[&.u-features-home-brief-home-heroIntroduction]:[line-height:1.7]",
              "[&.u-features-home-brief-home-heroIntroduction]:[margin:0_auto_18px]",
              "[&.u-features-home-brief-home-heroIntroduction]:text-balance",
              "max-[600px]:[&.u-features-home-brief-home-heroIntroduction]:[font-size:1.0625rem]",
            )}
          >
            {hero.introduction}
          </p>
          <p
            className={cx(
              "u-features-home-brief-home-heroDescription [&.u-features-home-brief-home-heroDescription]:[max-width:720px]",
              "[&.u-features-home-brief-home-heroDescription]:[color:#d7e4eb]",
              "[&.u-features-home-brief-home-heroDescription]:[font-size:1rem]",
              "[&.u-features-home-brief-home-heroDescription]:[line-height:1.8]",
              "[&.u-features-home-brief-home-heroDescription]:[margin:0_auto]",
              "[&.u-features-home-brief-home-heroDescription]:text-balance",
            )}
          >
            {hero.description}
          </p>
          <div
            className={cx(
              "u-features-home-brief-home-heroActions [&.u-features-home-brief-home-heroActions]:flex",
              "[&.u-features-home-brief-home-heroActions]:items-center",
              "[&.u-features-home-brief-home-heroActions]:justify-center [&.u-features-home-brief-home-heroActions]:flex-wrap",
              "[&.u-features-home-brief-home-heroActions]:gap-3 [&.u-features-home-brief-home-heroActions]:mt-8",
              "[&.u-features-home-brief-home-heroActions_a]:[min-width:188px]",
              "[&.u-features-home-brief-home-heroActions_a]:[border-radius:8px]",
              "max-[600px]:[&.u-features-home-brief-home-heroActions]:[gap:10px]",
              "max-[600px]:[&.u-features-home-brief-home-heroActions]:mt-6",
              "max-[600px]:[&.u-features-home-brief-home-heroActions_a]:w-full",
            )}
          >
            {hero.actions.map((action, index) => (
              <ButtonLink
                key={action.href}
                href={action.href}
                variant={index === 0 ? "light" : "outlineLight"}
              >
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
