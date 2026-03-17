import { PortableText } from "@portabletext/react";

export function ArticleBody({ body }: { body: any[] }) {
  return (
    <div className="prose prose-stone max-w-none
      prose-headings:font-serif prose-headings:text-brown
      prose-p:text-brown-mid prose-p:leading-relaxed
      prose-a:text-terracotta prose-a:no-underline hover:prose-a:underline
      prose-strong:text-brown prose-img:rounded-2xl">
      <PortableText value={body} />
    </div>
  );
}
