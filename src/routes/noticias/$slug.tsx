import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { ArrowLeft, Share2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { NewsImage } from "@/components/site/NewsImage";
import { fetchNews, fetchNewsBySlug } from "@/lib/content";
import { formatDate, type NewsPost } from "@/data/site";
import { getNewsImage } from "@/lib/news-image";

const getOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin);

export const Route = createFileRoute("/noticias/$slug")({
  loader: async ({ params }) => {
    const post = await fetchNewsBySlug({ data: params.slug });
    if (!post) throw notFound();
    const candidates = (await fetchNews()).filter((item) => item.slug !== params.slug);
    const related = [
      ...candidates.filter((item) => item.category === post.category),
      ...candidates.filter((item) => item.category !== post.category),
    ].slice(0, 3);
    return { post, related };
  },
  component: Post,
  head: async ({ params, loaderData }) => {
    const post = loaderData?.post;
    const origin = getOrigin();
    const articleUrl = new URL(`/noticias/${params.slug}`, origin).href;
    const imageUrl = post ? new URL(getNewsImage(post), origin).href : undefined;

    return {
      meta: [
        { title: post ? `${post.title} — Notícias` : "Notícia" },
        { name: "description", content: post?.excerpt ?? "Notícia da paróquia." },
        { property: "og:title", content: post?.title ?? "Notícia" },
        { property: "og:description", content: post?.excerpt ?? "" },
        { property: "og:type", content: "article" },
        { property: "og:url", content: articleUrl },
        ...(imageUrl
          ? [
              { property: "og:image", content: imageUrl },
              { property: "og:image:alt", content: post?.title ?? "Imagem da notícia" },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: articleUrl }],
      scripts: post
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "NewsArticle",
                headline: post.title,
                datePublished: post.date,
                author: { "@type": "Organization", name: post.author },
              }),
            },
          ]
        : [],
    };
  },
});

function Post() {
  const { post, related } = Route.useLoaderData() as { post: NewsPost; related: NewsPost[] };

  const share = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      void navigator.share({ title: post.title, url: window.location.href });
    } else if (typeof navigator !== "undefined") {
      void navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <article className="pt-32 pb-24 md:pt-40">
      <div className="container-page max-w-3xl">
        <Link
          to="/noticias"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden /> Voltar para notícias
        </Link>
        <span className="mt-8 block text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          {post.category}
        </span>
        <h1 className="mt-3 text-3xl font-semibold md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {post.author} · {formatDate(post.date)}
        </p>

        <NewsImage
          post={post}
          alt={post.title}
          width={1600}
          height={1000}
          className="mt-10 block h-auto w-full rounded-3xl shadow-[var(--shadow-lift)]"
        />

        <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{renderNewsParagraph(paragraph)}</p>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3 border-t border-border pt-8">
          <Button variant="outline" className="rounded-full" onClick={share}>
            <Share2 className="size-4" aria-hidden /> Compartilhar
          </Button>
        </div>
      </div>

      <div className="container-page mt-20">
        <h2 className="text-2xl font-semibold">Leia também</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              to="/noticias/$slug"
              params={{ slug: item.slug }}
              className="surface-card block h-full p-6"
            >
              <NewsImage
                post={item}
                alt=""
                loading="lazy"
                className="mb-4 block h-auto w-full rounded-2xl"
              />
              <span className="text-xs font-medium text-primary uppercase">{item.category}</span>
              <h3 className="mt-2 text-base leading-snug font-semibold">{item.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}

function renderNewsParagraph(paragraph: string): ReactNode {
  const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/(?!\/)[^\s)]*)\)/gi;
  const content: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(paragraph)) !== null) {
    const [markdown, label, href] = match;
    const external = /^https?:\/\//i.test(href);

    content.push(paragraph.slice(lastIndex, match.index));
    content.push(
      <a
        key={`${match.index}-${href}`}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition hover:decoration-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {label}
      </a>,
    );
    lastIndex = match.index + markdown.length;
  }

  content.push(paragraph.slice(lastIndex));
  return content;
}
