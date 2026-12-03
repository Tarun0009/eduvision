import { cx } from "@/lib/class-names";
import { Button } from "@/components/ui/Button";
import AdminField from "@/features/admin/components/AdminField";
import type { BlogBlock } from "../types";
import styles from "@/features/admin/admin.styles";
export default function BlockEditor({
  blocks,
  onChange,
}: {
  blocks: BlogBlock[];
  onChange: (blocks: BlogBlock[]) => void;
}) {
  function move(index: number, offset: number) {
    const next = [...blocks];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    onChange(next);
  }
  return (
    <section className={cx(styles.card)}>
      <h2>Article content</h2>
      <p className={cx(styles.help)}>
        Build the article with paragraphs, section headings, lists and quotes.
        List items go on separate lines.
      </p>
      {blocks.map((block, i) => (
        <div className={cx(styles.record)} key={block.id}>
          <div className={cx(styles.recordHeader)}>
            <strong>
              {i + 1}. {block.type}
            </strong>
            <div className={cx(styles.actions)}>
              <button
                type="button"
                className={cx(styles.linkButton)}
                disabled={!i}
                aria-label={`Move block ${i + 1} up`}
                onClick={() => move(i, -1)}
              >
                Move up
              </button>
              <button
                type="button"
                className={cx(styles.linkButton)}
                disabled={i === blocks.length - 1}
                aria-label={`Move block ${i + 1} down`}
                onClick={() => move(i, 1)}
              >
                Move down
              </button>
              <button
                type="button"
                className={cx(styles.linkButton)}
                aria-label={`Remove block ${i + 1}`}
                onClick={() =>
                  onChange(blocks.filter((b) => b.id !== block.id))
                }
              >
                Remove
              </button>
            </div>
          </div>
          <AdminField
            label={`Block ${i + 1} text`}
            value={block.text}
            multiline
            maxLength={6000}
            onChange={(text) =>
              onChange(
                blocks.map((b) => (b.id === block.id ? { ...b, text } : b)),
              )
            }
          />
        </div>
      ))}
      <div className={cx(styles.actions)}>
        {(["paragraph", "heading", "list", "quote"] as const).map((type) => (
          <Button
            key={type}
            variant="secondary"
            disabled={blocks.length >= 60}
            onClick={() =>
              onChange([...blocks, { id: crypto.randomUUID(), type, text: "" }])
            }
          >
            Add {type}
          </Button>
        ))}
      </div>
    </section>
  );
}
