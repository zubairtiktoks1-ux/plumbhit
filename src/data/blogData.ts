import { BlogPost } from '../types';
import { BASE_BLOG_POSTS_DATA } from './baseBlogPostsData';
import { EXTRA_LONG_TAIL_BLOG_POSTS } from './moreBlogPostsData';
import { LATEST_BLOG_POSTS_2026 } from './latestBlogPosts2026';
import { BLOG_POSTS_BATCH_1 } from './blogPostsBatch1';
import { BLOG_POSTS_BATCH_2 } from './blogPostsBatch2';
import { BLOG_POSTS_BATCH_3 } from './blogPostsBatch3';

export const BLOG_POSTS_DATA: BlogPost[] = [
  ...BASE_BLOG_POSTS_DATA,
  ...EXTRA_LONG_TAIL_BLOG_POSTS,
  ...LATEST_BLOG_POSTS_2026,
  ...BLOG_POSTS_BATCH_1,
  ...BLOG_POSTS_BATCH_2,
  ...BLOG_POSTS_BATCH_3
];

export const getCurrentDateString = (): string => {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getPublishedBlogPosts = (_refDate?: string): BlogPost[] => {
  return [...BLOG_POSTS_DATA].sort(
    (a, b) => new Date(b.publishDate + 'T12:00:00Z').getTime() - new Date(a.publishDate + 'T12:00:00Z').getTime()
  );
};

export const getUpcomingBlogPosts = (_refDate?: string): BlogPost[] => {
  return [];
};

export const getBlogPostBySlug = (slug: string, _refDate?: string, _allowFuture = true): BlogPost | undefined => {
  const normalizedSlug = slug.trim().toLowerCase().replace(/\/+$/, '');
  return BLOG_POSTS_DATA.find((p) => p.slug.toLowerCase() === normalizedSlug);
};

export const getPublishedCategories = (refDate?: string): string[] => {
  const published = getPublishedBlogPosts(refDate);
  const categories = Array.from(new Set(published.map((p) => p.category)));
  return ['All Topics', ...categories];
};

export const getRelatedPublishedPosts = (currentPost: BlogPost, limit = 3, refDate?: string): BlogPost[] => {
  const published = getPublishedBlogPosts(refDate).filter((p) => p.slug !== currentPost.slug);

  const explicitRelated = published.filter((p) => currentPost.relatedPostSlugs?.includes(p.slug));
  if (explicitRelated.length >= limit) {
    return explicitRelated.slice(0, limit);
  }

  const sameCategory = published.filter(
    (p) => p.category === currentPost.category && !explicitRelated.some((er) => er.slug === p.slug)
  );
  const combined = [...explicitRelated, ...sameCategory];

  if (combined.length >= limit) {
    return combined.slice(0, limit);
  }

  const remaining = published.filter((p) => !combined.some((c) => c.slug === p.slug));
  return [...combined, ...remaining].slice(0, limit);
};
