import { cx } from "@/lib/class-names";
import { Button } from "@/components/ui/Button";
import AdminField from "@/features/admin/components/AdminField";
import type { BlogBlock } from "../types";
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
      <h2>Article content</h2>
      <p
        className={cx(
          "u-features-admin-admin-help [&.u-features-admin-admin-help]:[font-size:0.875rem]",
          "[&.u-features-admin-admin-help]:[color:#536c73] [&.u-features-admin-admin-help]:[line-height:1.6]",
          "[&.u-features-admin-admin-help]:m-0",
        )}
      >
        Build the article with paragraphs, section headings, lists and quotes.
        List items go on separate lines.
      </p>
      {blocks.map((block, i) => (
        <div
          className={cx(
            "u-features-admin-admin-record [&.u-features-admin-admin-record_>_.u-features-admin-admin-field]:mb-5",
            "[&.u-features-admin-admin-record_>_.u-features-admin-admin-grid]:mb-5",
            "[&.u-features-admin-admin-record]:[border:1px_solid_var(--admin-line)]",
            "[&.u-features-admin-admin-record]:[border-radius:12px] [&.u-features-admin-admin-record]:[padding:22px]",
            "[&.u-features-admin-admin-record]:mb-5 max-[550px]:[&.u-features-admin-admin-record]:[padding:18px]",
          )}
          key={block.id}
        >
          <div
            className={cx(
              "u-features-admin-admin-recordHeader [&.u-features-admin-admin-recordHeader]:flex",
              "[&.u-features-admin-admin-recordHeader]:justify-between [&.u-features-admin-admin-recordHeader]:[gap:18px]",
              "[&.u-features-admin-admin-recordHeader]:items-center",
              "[&.u-features-admin-admin-recordHeader]:[margin-bottom:18px] [&.u-features-admin-admin-recordHeader_h3]:m-0",
              "max-[550px]:[&.u-features-admin-admin-recordHeader]:flex-wrap",
            )}
          >
            <strong>
              {i + 1}. {block.type}
            </strong>
            <div
              className={cx(
                "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
                "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
              )}
            >
              <button
                type="button"
                className={cx(
                  "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                  "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                  "[&.u-features-admin-admin-linkButton]:underline",
                  "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                  "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                )}
                disabled={!i}
                aria-label={`Move block ${i + 1} up`}
                onClick={() => move(i, -1)}
              >
                Move up
              </button>
              <button
                type="button"
                className={cx(
                  "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                  "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                  "[&.u-features-admin-admin-linkButton]:underline",
                  "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                  "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                )}
                disabled={i === blocks.length - 1}
                aria-label={`Move block ${i + 1} down`}
                onClick={() => move(i, 1)}
              >
                Move down
              </button>
              <button
                type="button"
                className={cx(
                  "u-features-admin-admin-linkButton [&.u-features-admin-admin-linkButton]:[border:0]",
                  "[&.u-features-admin-admin-linkButton]:[background:none] [&.u-features-admin-admin-linkButton]:[color:#08676b]",
                  "[&.u-features-admin-admin-linkButton]:underline",
                  "[&.u-features-admin-admin-linkButton]:[text-underline-offset:4px]",
                  "[&.u-features-admin-admin-linkButton]:[min-height:44px] [&.u-features-admin-admin-linkButton]:[padding:8px_0]",
                )}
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
      <div
        className={cx(
          "u-features-admin-admin-actions [&.u-features-admin-admin-actions]:flex [&.u-features-admin-admin-actions]:gap-3",
          "[&.u-features-admin-admin-actions]:items-center [&.u-features-admin-admin-actions]:flex-wrap",
        )}
      >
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
