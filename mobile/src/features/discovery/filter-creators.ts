import type { CreatorProfile, ID } from '@/domain/types';
import { normalizeForSearch } from '@/utils/format';

export type CreatorFilter = {
  query: string;
  categoryId?: ID;
};

export const filterCreators = (creators: CreatorProfile[], filter: CreatorFilter) => {
  const normalizedQuery = normalizeForSearch(filter.query);

  return creators.filter((creator) => {
    const matchesCategory =
      !filter.categoryId || creator.categoryIds.includes(filter.categoryId);
    const searchableText = normalizeForSearch(
      `${creator.displayName} ${creator.handle} ${creator.bio ?? ''}`,
    );
    const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
};
