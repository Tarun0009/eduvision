import { cx } from "@/lib/class-names";
import type { SiteContent } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";
import AdminField from "../components/AdminField";
import ImageField from "../components/ImageField";
type Props = {
  content: SiteContent;
  onChange: (content: SiteContent) => void;
  onBusy: (busy: boolean) => void;
};
export function TeamSettings({ content, onChange, onBusy }: Props) {
  const items = content.about.team;
  const update = (i: number, key: string, value: string | boolean) =>
    onChange({
      ...content,
      about: {
        ...content.about,
        team: items.map((p, n) => (i === n ? { ...p, [key]: value } : p)),
      },
    });
  return (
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
      <h2>Team profiles</h2>
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        Visible profiles appear on Our Team. Add accurate names, roles and
        biographies before publishing.
      </p>
      {items.map((person, i) => (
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
          <h3>Profile {i + 1}</h3>
          <div
            className={cx(
              "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
              "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
            )}
          >
            {(
              [
                ["name", "Full name"],
                ["role", "Role"],
                ["credentials", "Credentials"],
                ["bio", "Biography"],
              ] as const
            ).map(([key, label]) => (
              <AdminField
                key={key}
                label={label}
                value={person[key]}
                onChange={(value) => update(i, key, value)}
                multiline={key === "bio"}
                maxLength={key === "bio" ? 2000 : 200}
              />
            ))}
          </div>
          <ImageField
            value={person.imageUrl}
            onChange={(value) => update(i, "imageUrl", value)}
            onBusy={onBusy}
          />
          <AdminField
            label="Portrait description"
            value={person.imageAlt}
            onChange={(value) => update(i, "imageAlt", value)}
          />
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
                checked={person.visible}
                onChange={(e) => update(i, "visible", e.target.checked)}
              />
              Show profile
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
                onChange({
                  ...content,
                  about: {
                    ...content.about,
                    team: items.filter((_, n) => i !== n),
                  },
                })
              }
            >
              Remove profile {i + 1}
            </button>
          </div>
        </div>
      ))}
      <Button
        variant="secondary"
        disabled={items.length >= 20}
        onClick={() =>
          onChange({
            ...content,
            about: {
              ...content.about,
              team: [
                ...items,
                {
                  name: "",
                  role: "",
                  bio: "",
                  credentials: "",
                  imageUrl: "",
                  imageAlt: "",
                  visible: false,
                },
              ],
            },
          })
        }
      >
        Add team member
      </Button>
    </section>
  );
}
export function TestimonialSettings({ content, onChange, onBusy }: Props) {
  const items = content.testimonials.items;
  const update = (i: number, key: string, value: string | boolean) =>
    onChange({
      ...content,
      testimonials: {
        ...content.testimonials,
        items: items.map((p, n) => (i === n ? { ...p, [key]: value } : p)),
      },
    });
  return (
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
      <h2>Testimonials</h2>
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        Only publish genuine experiences with permission from the person quoted.
      </p>
      {items.map((person, i) => (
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
          <h3>Testimonial {i + 1}</h3>
          <div
            className={cx(
              "u-features-admin-admin-grid [&.u-features-admin-admin-grid]:grid",
              "[&.u-features-admin-admin-grid]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]",
              "[&.u-features-admin-admin-grid]:gap-5 max-[550px]:[&.u-features-admin-admin-grid]:[grid-template-columns:1fr]",
            )}
          >
            {(
              [
                ["name", "Full name"],
                ["detail", "Experience or service"],
                ["quote", "Testimonial"],
                ["sourceUrl", "Source URL"],
              ] as const
            ).map(([key, label]) => (
              <AdminField
                key={key}
                label={label}
                value={person[key]}
                onChange={(value) => update(i, key, value)}
                multiline={key === "quote"}
                maxLength={key === "quote" || key === "sourceUrl" ? 2000 : 200}
              />
            ))}
          </div>
          <ImageField
            value={person.imageUrl}
            onChange={(value) => update(i, "imageUrl", value)}
            onBusy={onBusy}
          />
          <AdminField
            label="Portrait description"
            value={person.imageAlt}
            onChange={(value) => update(i, "imageAlt", value)}
          />
          <label
            className={cx(
              "u-features-admin-admin-check [&.u-features-admin-admin-check]:flex",
              "[&.u-features-admin-admin-check]:items-center [&.u-features-admin-admin-check]:[gap:10px]",
              "[&.u-features-admin-admin-check]:[font-size:0.9375rem] [&.u-features-admin-admin-check]:py-3",
            )}
          >
            <input
              type="checkbox"
              checked={person.consentConfirmed}
              onChange={(e) => update(i, "consentConfirmed", e.target.checked)}
            />
            Permission to publish has been confirmed
          </label>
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
                checked={person.visible}
                onChange={(e) => update(i, "visible", e.target.checked)}
              />
              Show testimonial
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
                onChange({
                  ...content,
                  testimonials: {
                    ...content.testimonials,
                    items: items.filter((_, n) => i !== n),
                  },
                })
              }
            >
              Remove testimonial {i + 1}
            </button>
          </div>
        </div>
      ))}
      <Button
        variant="secondary"
        disabled={items.length >= 20}
        onClick={() =>
          onChange({
            ...content,
            testimonials: {
              ...content.testimonials,
              items: [
                ...items,
                {
                  name: "",
                  detail: "",
                  quote: "",
                  sourceUrl: "",
                  imageUrl: "",
                  imageAlt: "",
                  consentConfirmed: false,
                  visible: false,
                },
              ],
            },
          })
        }
      >
        Add testimonial
      </Button>
    </section>
  );
}
