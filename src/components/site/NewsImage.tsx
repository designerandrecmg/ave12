import { useState, type ImgHTMLAttributes } from "react";
import type { NewsPost } from "@/data/site";
import { getNewsImage } from "@/lib/news-image";

type NewsImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "onError" | "src"> & {
  post: Pick<NewsPost, "cover" | "coverUrl">;
};

export function NewsImage({ post, ...props }: NewsImageProps) {
  const imageUrl = getNewsImage(post);
  const databaseImageUrl = post.coverUrl?.trim();
  const [failedUrl, setFailedUrl] = useState<string>();

  if (databaseImageUrl && failedUrl === imageUrl) {
    return (
      <div
        className={`flex min-h-40 items-center justify-center bg-muted px-4 text-center text-sm text-muted-foreground ${props.className ?? ""}`}
        role="img"
        aria-label={props.alt || "Imagem da notícia indisponível"}
      >
        Não foi possível carregar a imagem cadastrada para esta notícia.
      </div>
    );
  }

  return (
    <img
      {...props}
      src={imageUrl}
      onError={(event) => {
        if (databaseImageUrl) setFailedUrl(imageUrl);
      }}
    />
  );
}
