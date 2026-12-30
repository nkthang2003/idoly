import { describe, expect, it } from '@jest/globals';

import { createFixtureEntities } from '@/data/fixtures';
import { filterCreators } from '@/features/discovery/filter-creators';

describe('filterCreators', () => {
  const creators = Object.values(createFixtureEntities().creators);

  it('matches Vietnamese names without requiring diacritics', () => {
    const result = filterCreators(creators, { query: 'may chi' });

    expect(result.map((creator) => creator.id)).toEqual(['creator-may-chi']);
  });

  it('combines query and category filters', () => {
    const matching = filterCreators(creators, {
      query: 'creator',
      categoryId: 'category-gaming',
    });
    const noMatch = filterCreators(creators, {
      query: 'Mây',
      categoryId: 'category-gaming',
    });

    expect(matching.map((creator) => creator.id)).toEqual([
      'creator-quang-duong',
    ]);
    expect(noMatch).toEqual([]);
  });

  it('returns recommendations when filters are clear', () => {
    expect(filterCreators(creators, { query: '' })).toHaveLength(creators.length);
  });
});
