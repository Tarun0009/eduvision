import { cx } from "@/lib/class-names";
import type { SiteContent } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";
import AdminField from "../components/AdminField";
import ImageField from "../components/ImageField";
import styles from "../admin.styles";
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
      <section className={cx(styles.card)}>
        <h2>Contact information</h2>
        <div className={cx(styles.grid)}>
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
          <div className={cx(styles.wide)}>
            <AdminField
              label="Office address"
              value={brand.address}
              onChange={(value) => update("address", value)}
              multiline
              maxLength={1000}
            />
          </div>
          <div className={cx(styles.wide)}>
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
      <section className={cx(styles.card)}>
        <h2>Business logo</h2>
        <ImageField
          value={brand.logoUrl}
          onChange={(value) => update("logoUrl", value)}
          onBusy={onBusy}
        />
        <p className={cx(styles.help)}>
          Leave empty to use the supplied Eduvision logo.
        </p>
      </section>
      <section className={cx(styles.card)}>
        <h2>Social links</h2>
        {brand.socialLinks.map((link, i) => (
          <div className={cx(styles.record)} key={i}>
            <div className={cx(styles.grid)}>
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
            <div className={cx(styles.recordHeader)}>
              <label className={cx(styles.check)}>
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
                className={cx(styles.linkButton)}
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
