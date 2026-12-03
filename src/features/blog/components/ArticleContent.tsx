import { cx } from "@/lib/class-names";
import type { BlogContent } from "../types";
import styles from "../blog.styles";
export default function ArticleContent({ post }: { post: BlogContent }) {
  return (
    <div className={cx(styles.prose)}>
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
