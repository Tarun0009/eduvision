import { cx } from "@/lib/class-names";
import type { SiteContent } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";
import AdminField from "../components/AdminField";
import ImageField from "../components/ImageField";
export default function ContactSettings({
  content,
  onChange,
  onBusy,
}: {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
  onBusy: (busy: boolean) => void;
}) {
  const brand = content.brand;
  const update = (key: keyof SiteContent["brand"], value: unknown) =>
    onChange({ ...content, brand: { ...brand, [key]: value } });
  return (
    <>
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
        <h2>Contact information</h2>
        <div
          className={cx(
            "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
            "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
            "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
          )}
        >
          {(
            [
              ["email", "Email address"],
              ["phone", "Phone number"],
              ["whatsappNumber", "WhatsApp number"],
            ] as const
          ).map(([key, label]) => (
            <AdminField
              key={key}
              label={label}
              value={brand[key]}
              onChange={(value) => update(key, value)}
              maxLength={key === "email" ? 254 : 30}
            />
          ))}
          <div
            className={cx(
              "u-features-admin-admin-wide [&.u-features-admin-admin-wide]:[grid-column:1_/_-1]",
            )}
          >
            <AdminField
              label="Office address"
              value={brand.address}
              onChange={(value) => update("address", value)}
              multiline
              maxLength={1000}
            />
          </div>
          <div
            className={cx(
              "u-features-admin-admin-wide [&.u-features-admin-admin-wide]:[grid-column:1_/_-1]",
            )}
          >
            <AdminField
              label="Map URL"
              value={content.about.mapUrl}
              onChange={(mapUrl) =>
                onChange({ ...content, about: { ...content.about, mapUrl } })
              }
              maxLength={2000}
              help="Use the HTTPS link for your office location."
            />
          </div>
        </div>
      </section>
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
        <h2>Business logo</h2>
        <ImageField
          value={brand.logoUrl}
          onChange={(value) => update("logoUrl", value)}
          onBusy={onBusy}
        />
        <p
          className={cx(
            "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
            "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
            "[&.u-features-admin-admin-help]:m-0",
          )}
        >
          Leave empty to use the supplied Eduvision logo.
        </p>
      </section>
      <section
        className={cx(
          "u-features-admin-admin-card [&.u-features-admin-admin-card]:[background:#fff]",
          "[&.u-features-admin-admin-card]:[border:1px_solid_var(--admin-line)]",
          "[&.u-features-admin-admin-card]:[border-radius:16px] [&.u-features-admin-admin-card]:[padding:26px]",
          "[&.u-features-admin-admin-card]:min-w-0 [&.u-features-admin-admin-card]:mb-6",
          "[&.u-features-admin-admin-card_h2]:[font-size:1.375rem] [&.u-features-admin-admin-card_h2]:mb-5",
          "[&.u-features-admin-admin-card_h3]:[font-size:1.125rem]",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-field]:mb-5",
          "[&.u-features-admin-admin-card_>_.u-features-admin-admin-grid]:mb-5",
          "[&.u-features-admin-admin-card_>_p]:[margin-bottom:22px] max-[550px]:[&.u-features-admin-admin-card]:p-5",
        )}
      >
        <h2>Social links</h2>
        {brand.socialLinks.map((link, i) => (
          <div
            className={cx(
              "u-features-admin-admin-record [&.u-features-admin-admin-record_>_.u-features-admin-admin-field]:mb-5",
              "[&.u-features-admin-admin-record_>_.u-features-admin-admin-grid]:mb-5",
              "[&.u-features-admin-admin-record]:[border:1px_solid_var(--admin-line)]",
              "[&.u-features-admin-admin-record]:[border-radius:12px] [&.u-features-admin-admin-record]:[padding:22px]",
              "[&.u-features-admin-admin-record]:mb-5 max-[550px]:[&.u-features-admin-admin-record]:[padding:18px]",
            )}
            key={i}
          >
            <div
              className={cx(
                "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
                "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
                "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
              )}
            >
              <AdminField
                label={`Social platform ${i + 1}`}
                value={link.label}
                onChange={(label) =>
                  update(
                    "socialLinks",
                    brand.socialLinks.map((item, n) =>
                      n === i ? { ...item, label } : item,
                    ),
                  )
                }
                maxLength={60}
              />
              <AdminField
                label={`Social URL ${i + 1}`}
                value={link.href}
                onChange={(href) =>
                  update(
                    "socialLinks",
                    brand.socialLinks.map((item, n) =>
                      n === i ? { ...item, href } : item,
                    ),
                  )
                }
                maxLength={2000}
              />
            </div>
            <div
              className={cx(
                "u-features-admin-admin-recordHeader [&.u-features-admin-admin-recordHeader]:flex",
                "[&.u-features-admin-admin-recordHeader]:justify-between [&.u-features-admin-admin-recordHeader]:[gap:18px]",
                "[&.u-features-admin-admin-recordHeader]:items-center",
                "[&.u-features-admin-admin-recordHeader]:[margin-bottom:18px] [&.u-features-admin-admin-recordHeader_h3]:m-0",
                "max-[550px]:[&.u-features-admin-admin-recordHeader]:flex-wrap",
              )}
            >
              <label
                className={cx(
                  "u-features-admin-admin-check [&.u-features-admin-admin-check]:flex",
                  "[&.u-features-admin-admin-check]:items-center [&.u-features-admin-admin-check]:[gap:10px]",
                  "[&.u-features-admin-admin-check]:[font-size:0.9375rem] [&.u-features-admin-admin-check]:py-3",
                )}
              >
                <input
                  type="checkbox"
                  checked={link.visible}
                  onChange={(e) =>
                    update(
                      "socialLinks",
                      brand.socialLinks.map((item, n) =>
                        n === i ? { ...item, visible: e.target.checked } : item,
                      ),
                    )
                  }
                />
                Show link
              </label>
              <button
                type="button"
                className={cx(
                  "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                  "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                  "[&.u-features-admin-admin-linkButton]:underline",
                  "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                  "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                )}
                onClick={() =>
                  update(
                    "socialLinks",
                    brand.socialLinks.filter((_, n) => n !== i),
                  )
                }
              >
                Remove link {i + 1}
              </button>
            </div>
          </div>
        ))}
        <Button
          variant="secondary"
          disabled={brand.socialLinks.length >= 8}
          onClick={() =>
            update("socialLinks", [
              ...brand.socialLinks,
              { label: "", href: "", visible: false },
            ])
          }
        >
          Add social link
        </Button>
      </section>
    </>
  );
}
