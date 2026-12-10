export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  relatedProducts?: string[];
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
};
