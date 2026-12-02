import type { Lang } from '../i18n/config';
import type { Post } from './blog';

/**
 * Categories for the blog listing filters, by body area.
 *
 * Each article sets its category in the frontmatter (`category: knee`), with
 * the same key in every locale. The keys are validated by the content schema,
 * so an article without one, or with an unknown key, fails the build.
 */
export const categoryIds = ['back-neck', 'shoulder-hand', 'hip', 'knee', 'foot-ankle', 'neuro', 'women', 'general'] as const;
export type CategoryId = (typeof categoryIds)[number];

const labels: Record<CategoryId, Record<Lang, string>> = {
  'back-neck': { es: 'Espalda y cuello', en: 'Back & neck' },
  'shoulder-hand': { es: 'Hombro, codo y mano', en: 'Shoulder, elbow & hand' },
  hip: { es: 'Cadera y muslo', en: 'Hip & thigh' },
  knee: { es: 'Rodilla', en: 'Knee' },
  'foot-ankle': { es: 'Pie, tobillo y pierna', en: 'Foot, ankle & leg' },
  neuro: { es: 'Neurología y mareos', en: 'Neuro & dizziness' },
  women: { es: 'Salud de la mujer', en: "Women's health" },
  general: { es: 'Salud general', en: 'General health' },
};

export function categoryLabel(post: Post, lang: Lang): string {
  return labels[post.data.category][lang];
}

/** Category chips for a locale's posts, most used first. */
export function categoryCounts(posts: Post[], lang: Lang): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  posts.forEach((p) => {
    const name = categoryLabel(p, lang);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  });
  return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}
