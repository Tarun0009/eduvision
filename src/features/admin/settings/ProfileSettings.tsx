import { cx } from "@/lib/class-names";
import type { SiteContent } from "@/lib/site-content";
import { Button } from "@/components/ui/Button";
import AdminField from "../components/AdminField";
import ImageField from "../components/ImageField";
import styles from "../admin.styles";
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
    <section className={cx(styles.card)}>
      <h2>Team profiles</h2>
      <p className={cx(styles.help)}>
        Visible profiles appear on Our Team. Add accurate names, roles and
        biographies before publishing.
      </p>
      {items.map((person, i) => (
        <div className={cx(styles.record)} key={i}>
          <h3>Profile {i + 1}</h3>
          <div className={cx(styles.grid)}>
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
          <div className={cx(styles.recordHeader)}>
            <label className={cx(styles.check)}>
              <input
                type="checkbox"
                checked={person.visible}
                onChange={(e) => update(i, "visible", e.target.checked)}
              />
              Show profile
            </label>
            <button
              type="button"
              className={cx(styles.linkButton)}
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
    <section className={cx(styles.card)}>
      <h2>Testimonials</h2>
      <p className={cx(styles.help)}>
        Only publish genuine experiences with permission from the person quoted.
      </p>
      {items.map((person, i) => (
        <div className={cx(styles.record)} key={i}>
          <h3>Testimonial {i + 1}</h3>
          <div className={cx(styles.grid)}>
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
          <label className={cx(styles.check)}>
            <input
              type="checkbox"
              checked={person.consentConfirmed}
              onChange={(e) => update(i, "consentConfirmed", e.target.checked)}
            />
            Permission to publish has been confirmed
          </label>
          <div className={cx(styles.recordHeader)}>
            <label className={cx(styles.check)}>
              <input
                type="checkbox"
                checked={person.visible}
                onChange={(e) => update(i, "visible", e.target.checked)}
              />
              Show testimonial
            </label>
            <button
              type="button"
              className={cx(styles.linkButton)}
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
