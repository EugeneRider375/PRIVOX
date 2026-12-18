/** Anchors of all nine scenarios, in the order of messages `solutions.items`; the first six have an illustration. */
export const SOLUTION_IDS = ['security', 'buildings', 'hotels', 'logistics', 'industry', 'parking', 'coldrooms', 'agriculture', 'remote'] as const;
/** Module slugs matching the " · "-separated module names of each item. */
export const SOLUTION_MODULES = [
  ['communication', 'dispatch', 'guard-patrol'],
  ['communication', 'guard-patrol', 'iot'],
  ['communication', 'dispatch', 'iot'],
  ['communication', 'dispatch'],
  ['communication', 'guard-patrol', 'iot'],
  ['communication', 'guard-patrol'],
  ['iot', 'communication'],
  ['iot', 'communication'],
  ['iot', 'guard-patrol', 'dispatch'],
] as const;
