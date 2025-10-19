/* eslint-disable*/
/**
 * Build a reusable MongoDB filter from incoming query params.
 * - cuisine: accepts single value, comma-separated string, or array
 * - name: case-insensitive partial match against name.english
 */
export function buildQueryFilter(query: any) {
  const filter: any = {};

  if (query?.cuisine) {
    // normalize cuisine to an array of strings
    let cuisines: string[] = [];
    if (Array.isArray(query.cuisine)) cuisines = query.cuisine;
    else if (typeof query.cuisine === 'string')
      cuisines = query.cuisine.split(',').map((s) => s.trim()).filter(Boolean);

    if (cuisines.length === 1) filter.cuisine = cuisines[0];
    else if (cuisines.length > 1) filter.cuisine = { $in: cuisines };
  }

  if (query?.name) {
    filter['name.english'] = { $regex: query.name, $options: 'i' };
  }

  return filter;
}
