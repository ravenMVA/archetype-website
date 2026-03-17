export const ARTICLES_QUERY = `
  *[_type == "article"] | order(publishedAt desc) {
    _id, title, slug, publishedAt, category, excerpt,
    "coverImage": coverImage.asset->url,
    author->{ name, role }
  }
`;

export const ARTICLE_BY_SLUG_QUERY = `
  *[_type == "article" && slug.current == $slug][0] {
    _id, title, slug, publishedAt, category, excerpt, body,
    "coverImage": coverImage.asset->url,
    author->{ name, role },
    seoTitle, seoDescription
  }
`;

export const ARTICLE_SLUGS_QUERY = `
  *[_type == "article"]{ "slug": slug.current }
`;
