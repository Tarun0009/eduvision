import { cx } from "@/lib/class-names";
import type { BlogContent } from "../types";
export default function ArticleContent({ post }: { post: BlogContent }) {
  return (
    <div
      className={cx(
        "u-features-blog-blog-prose [&.u-features-blog-blog-prose]:[font-size:1.0625rem]",
        "[&.u-features-blog-blog-prose]:[line-height:1.9] [&.u-features-blog-blog-prose]:[color:#304e5c]",
        "[&.u-features-blog-blog-prose]:[overflow-wrap:anywhere] [&.u-features-blog-blog-prose_p]:[margin:0_0_24px]",
        "[&.u-features-blog-blog-prose_p]:whitespace-pre-line",
        "[&.u-features-blog-blog-prose_h2]:[font-size:clamp(1.6rem,_3vw,_2.1rem)]",
        "[&.u-features-blog-blog-prose_h2]:[line-height:1.3] [&.u-features-blog-blog-prose_h2]:[letter-spacing:-0.025em]",
        "[&.u-features-blog-blog-prose_h2]:[margin:44px_0_20px]",
        "[&.u-features-blog-blog-prose_h2]:[scroll-margin-top:130px] [&.u-features-blog-blog-prose_h2:first-child]:mt-0",
        "[&.u-features-blog-blog-prose_ul]:list-disc [&.u-features-blog-blog-prose_ul]:pl-6",
        "[&.u-features-blog-blog-prose_ul]:[margin:24px_0] [&.u-features-blog-blog-prose_li]:pl-2",
        "[&.u-features-blog-blog-prose_li]:[margin-bottom:10px]",
        "[&.u-features-blog-blog-prose_blockquote]:[border-left:3px_solid_#0b7779]",
        "[&.u-features-blog-blog-prose_blockquote]:[padding:20px_24px]",
        "[&.u-features-blog-blog-prose_blockquote]:[background:var(--paper)]",
        "[&.u-features-blog-blog-prose_blockquote]:[margin:30px_0]",
        "[&.u-features-blog-blog-prose_blockquote]:[font-size:1.2rem]",
        "[&.u-features-blog-blog-prose_blockquote]:whitespace-pre-line",
      )}
    >
      {post.blocks.map((block) =>
        block.type === "heading" ? (
          <h2 key={block.id} id={block.id}>
            {block.text}
          </h2>
        ) : block.type === "quote" ? (
          <blockquote key={block.id}>{block.text}</blockquote>
        ) : block.type === "list" ? (
          <ul key={block.id}>
            {block.text
              .split("\n")
              .filter(Boolean)
              .map((line, i) => (
                <li key={i}>{line}</li>
              ))}
          </ul>
        ) : (
          <p key={block.id}>{block.text}</p>
        ),
      )}
    </div>
  );
}
