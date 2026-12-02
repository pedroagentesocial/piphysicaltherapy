import type { Lang } from '../i18n/config';
import type { Post } from './blog';

/**
 * Categories for the blog listing filters, by body area.
 *
 * The articles have no category field in their frontmatter, so the category
 * is derived here from the shared `translationKey` (same category in every
 * locale). Known articles are listed explicitly; a new article falls back to
 * the keyword rules below and, if nothing matches, to "general".
 */
export type CategoryId = 'back-neck' | 'shoulder-hand' | 'hip' | 'knee' | 'foot-ankle' | 'neuro' | 'women' | 'general';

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

const byKey: Record<string, CategoryId> = {
  'low-back-pain-early-pt': 'back-neck',
  'lumbar-spinal-stenosis': 'back-neck',
  sciatica: 'back-neck',
  'neck-headache': 'back-neck',
  'neck-pain-desk': 'back-neck',
  'cervical-radiculopathy': 'back-neck',
  'whiplash-utah': 'back-neck',
  'adolescent-scoliosis': 'back-neck',
  'ankylosing-spondylitis': 'back-neck',
  'spondylolysis-young-athletes': 'back-neck',
  'tmd-jaw-pain': 'back-neck',
  'frozen-shoulder': 'shoulder-hand',
  'shoulder-rotator-cuff': 'shoulder-hand',
  'rotator-cuff-repair-rehab': 'shoulder-hand',
  'shoulder-dislocation': 'shoulder-hand',
  'clavicle-fracture': 'shoulder-hand',
  'proximal-humerus-fracture': 'shoulder-hand',
  'tennis-elbow': 'shoulder-hand',
  'cubital-tunnel': 'shoulder-hand',
  'carpal-tunnel': 'shoulder-hand',
  'de-quervain': 'shoulder-hand',
  'thumb-arthritis': 'shoulder-hand',
  'wrist-fracture': 'shoulder-hand',
  'hip-osteoarthritis': 'hip',
  'hip-replacement-rehab': 'hip',
  'hip-impingement-fai': 'hip',
  'lateral-hip-pain': 'hip',
  'hip-fracture': 'hip',
  'groin-pain-athletes': 'hip',
  'hamstring-strain': 'hip',
  'acl-return-to-sport': 'knee',
  'meniscus-tear': 'knee',
  'knee-osteoarthritis': 'knee',
  'knee-replacement-rehab': 'knee',
  'runners-knee': 'knee',
  'jumpers-knee': 'knee',
  'it-band-syndrome': 'knee',
  'osgood-schlatter': 'knee',
  'patellar-dislocation': 'knee',
  'achilles-tendinopathy': 'foot-ankle',
  'achilles-rupture': 'foot-ankle',
  'ankle-sprain': 'foot-ankle',
  'ankle-fracture': 'foot-ankle',
  'plantar-fasciitis': 'foot-ankle',
  'mortons-neuroma': 'foot-ankle',
  'posterior-tibial-tendon': 'foot-ankle',
  'shin-splints': 'foot-ankle',
  concussion: 'neuro',
  bppv: 'neuro',
  'vestibular-neuritis': 'neuro',
  'parkinsons-disease': 'neuro',
  'multiple-sclerosis-exercise': 'neuro',
  'stroke-rehabilitation': 'neuro',
  'diastasis-recti': 'women',
  'pregnancy-pelvic-girdle-pain': 'women',
  'urinary-incontinence': 'women',
  'breast-cancer-lymphedema': 'women',
  'fall-prevention': 'general',
  'osteoporosis-exercise': 'general',
  fibromyalgia: 'general',
  'peripheral-artery-disease-claudication': 'general',
  'direct-access-utah': 'general',
};

/** Fallback for articles not listed above, checked in order. */
const rules: [RegExp, CategoryId][] = [
  [/pregnan|postpartum|pelvic|breast|incontinence/, 'women'],
  [/stroke|vestibul|vertigo|dizz|concussion|parkinson|sclerosis|neuro/, 'neuro'],
  [/back|spine|spinal|lumbar|neck|cervical|whiplash|sciatica|scoliosis|jaw/, 'back-neck'],
  [/shoulder|rotator|elbow|wrist|hand|thumb|finger|clavicle|humerus/, 'shoulder-hand'],
  [/knee|patell|acl|menisc/, 'knee'],
  [/hip|groin|hamstring|thigh/, 'hip'],
  [/ankle|foot|achilles|plantar|heel|toe|shin|calf/, 'foot-ankle'],
];

export function categoryOf(post: Post): CategoryId {
  const key = post.data.translationKey;
  return byKey[key] ?? rules.find(([re]) => re.test(key))?.[1] ?? 'general';
}

export function categoryLabel(post: Post, lang: Lang): string {
  return labels[categoryOf(post)][lang];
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
