import { cx } from "@/lib/class-names";
import SiteImage from "@/components/media/SiteImage";
import { ButtonLink } from "@/components/ui/Button";
import {
  marketingPartners,
  marketingPartnersSection,
} from "@/content/partners";
import { safeHref } from "@/lib/site-content";
export default function MarketingPartnersSection() {
  return (
    <section
      className={cx(
        "u-features-home-partners-marketingBand [&.u-features-home-partners-marketingBand]:py-22",
        "[&.u-features-home-partners-marketingBand]:[border-top:1px_solid_#e5eeec]",
        "[&.u-features-home-partners-marketingBand]:[background:#fff]",
        "[&.u-features-home-partners-marketingBand]:[scroll-margin-top:112px]",
        "max-[800px]:[&.u-features-home-partners-marketingBand]:py-16",
        "max-[600px]:[&.u-features-home-partners-marketingBand]:py-12",
      )}
      id="marketing-partners"
      aria-labelledby="marketing-partners-title"
    >
      <div
        className={cx(
          "ui-container [width:min(1184px,_calc(100%_-_64px))] mx-auto max-[800px]:[width:calc(100%_-_40px)]",
        )}
      >
        <div
          className={cx(
            "u-features-home-partners-header [&.u-features-home-partners-header]:flex",
            "[&.u-features-home-partners-header]:flex-wrap [&.u-features-home-partners-header]:items-end",
            "[&.u-features-home-partners-header]:justify-between [&.u-features-home-partners-header]:gap-6",
            "[&.u-features-home-partners-header]:mb-8 [&.u-features-home-partners-header_h2]:[max-width:640px]",
            "[&.u-features-home-partners-header_h2]:mb-3 [&.u-features-home-partners-header_p]:[max-width:62ch]",
            "[&.u-features-home-partners-header_p]:m-0 [&.u-features-home-partners-header_p]:[line-height:1.75]",
          )}
        >
          <div>
            <p
              className={cx(
                "u-features-home-brief-home-eyebrow [&.u-features-home-brief-home-eyebrow]:[color:#08676b]",
                "[&.u-features-home-brief-home-eyebrow]:[font-size:.875rem] [&.u-features-home-brief-home-eyebrow]:font-semibold",
                "[&.u-features-home-brief-home-eyebrow]:[margin-bottom:18px]",
                "max-[600px]:[&.u-features-home-brief-home-eyebrow]:[font-size:.8125rem]",
                "max-[600px]:[&.u-features-home-brief-home-eyebrow]:mb-4",
              )}
            >
              {marketingPartnersSection.eyebrow}
            </p>
            <h2 id="marketing-partners-title">
              {marketingPartnersSection.title}
            </h2>
            <p>{marketingPartnersSection.description}</p>
          </div>
          <ButtonLink
            href={marketingPartnersSection.cta.href}
            variant="secondary"
          >
            {marketingPartnersSection.cta.label}
          </ButtonLink>
        </div>

        <div
          className={cx(
            "u-features-home-partners-platforms [&.u-features-home-partners-platforms]:flex",
            "[&.u-features-home-partners-platforms]:flex-wrap [&.u-features-home-partners-platforms]:gap-3",
            "[&.u-features-home-partners-platforms]:mb-7 [&.u-features-home-partners-platforms_span]:inline-flex",
            "[&.u-features-home-partners-platforms_span]:items-center [&.u-features-home-partners-platforms_span]:gap-2",
            "[&.u-features-home-partners-platforms_span]:[padding:8px_14px]",
            "[&.u-features-home-partners-platforms_span]:[border:1px_solid_#dce6e4]",
            "[&.u-features-home-partners-platforms_span]:[border-radius:10px]",
            "[&.u-features-home-partners-platforms_span]:[background:#f7fbfa]",
            "[&.u-features-home-partners-platforms_span]:[color:#123158]",
            "[&.u-features-home-partners-platforms_span]:[font-size:0.875rem]",
            "[&.u-features-home-partners-platforms_span]:font-semibold",
          )}
          aria-label="Digital marketing channels and platforms"
        >
          {marketingPartnersSection.platforms.map((platform) => (
            <span key={platform}>{platform}</span>
          ))}
        </div>

        <ul
          className={cx(
            "u-features-home-partners-marketingLogoGrid [&.u-features-home-partners-marketingLogoGrid]:grid",
            "[&.u-features-home-partners-marketingLogoGrid]:[grid-template-columns:repeat(6,_minmax(0,_1fr))]",
            "[&.u-features-home-partners-marketingLogoGrid]:gap-4 [&.u-features-home-partners-marketingLogoGrid]:m-0",
            "[&.u-features-home-partners-marketingLogoGrid]:p-0 [&.u-features-home-partners-marketingLogoGrid]:list-none",
            "max-[1050px]:[&.u-features-home-partners-marketingLogoGrid]:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
            "max-[600px]:[&.u-features-home-partners-marketingLogoGrid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
          )}
          aria-label="Digital marketing client and partner logos"
        >
          {marketingPartners.map((partner) => {
            const content = partner.logoUrl ? (
              <SiteImage
                src={partner.logoUrl}
                alt={partner.logoAlt || partner.name}
                width={140}
                height={44}
              />
            ) : (
              <>
                <span
                  className={cx(
                    "u-features-home-partners-logoMonogram [&.u-features-home-partners-logoMonogram]:w-8",
                    "[&.u-features-home-partners-logoMonogram]:h-8 [&.u-features-home-partners-logoMonogram]:[border-radius:8px]",
                    "[&.u-features-home-partners-logoMonogram]:[background:#102e42]",
                    "[&.u-features-home-partners-logoMonogram]:[color:#b6e4dc] [&.u-features-home-partners-logoMonogram]:grid",
                    "[&.u-features-home-partners-logoMonogram]:[place-items:center]",
                    "[&.u-features-home-partners-logoMonogram]:[font-size:0.75rem]",
                    "[&.u-features-home-partners-logoMonogram]:font-semibold",
                    "[&.u-features-home-partners-logoMonogram]:[flex-shrink:0]",
                    "[&.u-features-home-partners-logoMonogram]:[transition:background-color_220ms,_color_220ms,_transform_220ms]",
                    "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoMonogram]:[background:#08676b]",
                    "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoMonogram]:[color:#fff]",
                    "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoMonogram]:[transform:scale(1.06)]",
                  )}
                  aria-hidden="true"
                >
                  {partner.monogram}
                </span>
                <span
                  className={cx(
                    "u-features-home-partners-logoWordmark [&.u-features-home-partners-logoWordmark]:[font-size:0.9375rem]",
                    "[&.u-features-home-partners-logoWordmark]:font-semibold",
                    "[&.u-features-home-partners-logoWordmark]:[color:#123158]",
                    "[&.u-features-home-partners-logoWordmark]:[letter-spacing:-0.015em]",
                    "[&.u-features-home-partners-logoWordmark]:[line-height:1.25] [&.u-features-home-partners-logoWordmark]:truncate",
                    "[&.u-features-home-partners-logoWordmark]:[transition:color_220ms]",
                    "[@media(hover:_hover)_and_(pointer:_fine)]:group-hover:[&.u-features-home-partners-logoWordmark]:[color:#08676b]",
                  )}
                >
                  {partner.name}
                </span>
              </>
            );
            return (
              <li key={partner.id} className="list-none">
                {partner.href ? (
                  <a
                    href={safeHref(partner.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cx(
                      "u-features-home-partners-marketingLogoTile group",
                      "[&.u-features-home-partners-marketingLogoTile]:[background:#fff]",
                      "[&.u-features-home-partners-marketingLogoTile]:[border:1px_solid_#dce6e4]",
                      "[&.u-features-home-partners-marketingLogoTile]:[border-radius:14px]",
                      "[&.u-features-home-partners-marketingLogoTile]:[min-height:92px]",
                      "[&.u-features-home-partners-marketingLogoTile]:px-4 [&.u-features-home-partners-marketingLogoTile]:py-3",
                      "[&.u-features-home-partners-marketingLogoTile]:flex [&.u-features-home-partners-marketingLogoTile]:items-center",
                      "[&.u-features-home-partners-marketingLogoTile]:justify-center",
                      "[&.u-features-home-partners-marketingLogoTile]:gap-2.5 [&.u-features-home-partners-marketingLogoTile]:min-w-0",
                      "[&.u-features-home-partners-marketingLogoTile]:[box-shadow:0_2px_10px_#12364204]",
                      "[&.u-features-home-partners-marketingLogoTile]:[transition:transform_220ms_ease-out,_border-color_220ms,_background-color_220ms,_box-shadow_220ms]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[max-height:44px]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[width:auto]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[max-width:100%]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:object-contain",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[filter:grayscale(35%)]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:opacity-85",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[transition:filter_220ms,_opacity_220ms,_transform_220ms]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[transform:translateY(-3px)]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[border-color:#438e84]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[background:#f7fbfa]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[box-shadow:0_12px_26px_-10px_#12364224]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:[filter:grayscale(0%)]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:opacity-100",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:[transform:scale(1.04)]",
                      "motion-reduce:[&.u-features-home-partners-marketingLogoTile]:[transition:none]",
                      "motion-reduce:[&.u-features-home-partners-marketingLogoTile:hover]:[transform:none]!",
                    )}
                    aria-label={partner.name}
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    className={cx(
                      "u-features-home-partners-marketingLogoTile group",
                      "[&.u-features-home-partners-marketingLogoTile]:[background:#fff]",
                      "[&.u-features-home-partners-marketingLogoTile]:[border:1px_solid_#dce6e4]",
                      "[&.u-features-home-partners-marketingLogoTile]:[border-radius:14px]",
                      "[&.u-features-home-partners-marketingLogoTile]:[min-height:92px]",
                      "[&.u-features-home-partners-marketingLogoTile]:px-4 [&.u-features-home-partners-marketingLogoTile]:py-3",
                      "[&.u-features-home-partners-marketingLogoTile]:flex [&.u-features-home-partners-marketingLogoTile]:items-center",
                      "[&.u-features-home-partners-marketingLogoTile]:justify-center",
                      "[&.u-features-home-partners-marketingLogoTile]:gap-2.5 [&.u-features-home-partners-marketingLogoTile]:min-w-0",
                      "[&.u-features-home-partners-marketingLogoTile]:[box-shadow:0_2px_10px_#12364204]",
                      "[&.u-features-home-partners-marketingLogoTile]:[transition:transform_220ms_ease-out,_border-color_220ms,_background-color_220ms,_box-shadow_220ms]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[max-height:44px]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[width:auto]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[max-width:100%]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:object-contain",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[filter:grayscale(35%)]",
                      "[&.u-features-home-partners-marketingLogoTile_img]:opacity-85",
                      "[&.u-features-home-partners-marketingLogoTile_img]:[transition:filter_220ms,_opacity_220ms,_transform_220ms]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[transform:translateY(-3px)]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[border-color:#438e84]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[background:#f7fbfa]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover]:[box-shadow:0_12px_26px_-10px_#12364224]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:[filter:grayscale(0%)]",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:opacity-100",
                      "[@media(hover:_hover)_and_(pointer:_fine)]:[&.u-features-home-partners-marketingLogoTile:hover_img]:[transform:scale(1.04)]",
                      "motion-reduce:[&.u-features-home-partners-marketingLogoTile]:[transition:none]",
                      "motion-reduce:[&.u-features-home-partners-marketingLogoTile:hover]:[transform:none]!",
                    )}
                  >
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
