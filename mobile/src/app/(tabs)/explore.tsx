import { useRouter } from 'expo-router';
import { Fragment, useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { CreatorCard } from '@/components/discovery/creator-card';
import { FilterChip } from '@/components/discovery/filter-chip';
import { SearchField } from '@/components/discovery/search-field';
import { Screen } from '@/components/layout/screen';
import { AppText } from '@/components/ui/app-text';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { InlineError } from '@/components/ui/inline-error';
import { copy } from '@/content/vi';
import type { ActionState } from '@/domain/types';
import { filterCreators } from '@/features/discovery/filter-creators';
import {
  followActionKey,
  useIdolyStore,
} from '@/store/idoly-store';
import { selectActiveFanId } from '@/store/selectors';
import { spacing } from '@/theme/tokens';

const asFollowState = (value: string | undefined): ActionState =>
  value === 'processing' || value === 'error' ? value : 'idle';

export default function ExploreScreen() {
  const router = useRouter();
  const creatorsById = useIdolyStore((state) => state.entities.creators);
  const categoriesById = useIdolyStore((state) => state.entities.categories);
  const follows = useIdolyStore((state) => state.entities.follows);
  const query = useIdolyStore((state) => state.ui.exploreQuery);
  const selectedCategoryId = useIdolyStore(
    (state) => state.ui.selectedCategoryId,
  );
  const actionStates = useIdolyStore((state) => state.ui.actionStateByKey);
  const actionErrors = useIdolyStore((state) => state.ui.actionErrorByKey);
  const activeFanId = useIdolyStore(selectActiveFanId);
  const setQuery = useIdolyStore((state) => state.setExploreQuery);
  const toggleCategory = useIdolyStore((state) => state.toggleCategory);
  const clearFilters = useIdolyStore((state) => state.clearExploreFilters);
  const toggleFollow = useIdolyStore((state) => state.toggleFollow);

  const creators = useMemo(() => Object.values(creatorsById), [creatorsById]);
  const categories = useMemo(
    () => Object.values(categoriesById),
    [categoriesById],
  );
  const results = useMemo(
    () =>
      filterCreators(creators, {
        query,
        categoryId: selectedCategoryId,
      }),
    [creators, query, selectedCategoryId],
  );
  const isFiltering = Boolean(query.trim() || selectedCategoryId);

  return (
    <Screen testID="explore-screen">
      <AppText accessibilityRole="header" variant="display">
        {copy.explore.title}
      </AppText>
      <DemoNotice />
      <SearchField
        onChange={setQuery}
        onClear={() => setQuery('')}
        value={query}
      />

      <View style={styles.filterGroup}>
        <AppText variant="bodyMedium">{copy.explore.categoriesLabel}</AppText>
        <ScrollView
          horizontal
          keyboardShouldPersistTaps="handled"
          showsHorizontalScrollIndicator={false}>
          <View style={styles.chips}>
            <FilterChip
              id="all"
              label={copy.explore.allCategories}
              onPress={() => toggleCategory(undefined)}
              selected={!selectedCategoryId}
            />
            {categories.map((category) => (
              <FilterChip
                id={category.id}
                key={category.id}
                label={category.name}
                onPress={toggleCategory}
                selected={selectedCategoryId === category.id}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.sectionHeading}>
        <AppText variant="headingSmall">
          {isFiltering ? copy.explore.results : copy.explore.recommendations}
        </AppText>
        <AppText tabular tone="secondary">
          {copy.explore.resultCount(results.length)}
        </AppText>
      </View>

      {results.length === 0 ? (
        <EmptyState
          actionLabel={isFiltering ? copy.explore.clearFilters : undefined}
          body={
            isFiltering
              ? copy.explore.noResultsBody
              : copy.explore.noRecommendationsBody
          }
          onAction={isFiltering ? clearFilters : undefined}
          title={
            isFiltering
              ? copy.explore.noResultsTitle
              : copy.explore.noRecommendationsTitle
          }
        />
      ) : (
        <View style={styles.list}>
          {results.map((creator) => {
            const key = followActionKey(creator.id);
            const following = activeFanId
              ? Boolean(follows[`${activeFanId}:${creator.id}`])
              : false;
            const error = actionErrors[key];
            return (
              <Fragment key={creator.id}>
                <CreatorCard
                  actionState={asFollowState(actionStates[key])}
                  categoryNames={creator.categoryIds
                    .map((id) => categoriesById[id]?.name)
                    .filter((name): name is string => Boolean(name))}
                  creator={creator}
                  followDisabled={!activeFanId}
                  followDisabledReason={
                    !activeFanId ? copy.states.fanRequired : undefined
                  }
                  following={following}
                  onOpen={() =>
                    router.push({
                      pathname: '/creators/[creatorId]',
                      params: { creatorId: creator.id },
                    })
                  }
                  onToggleFollow={() => void toggleFollow(creator.id)}
                />
                {error ? (
                  <InlineError
                    message={
                      error === 'fanRequired'
                        ? copy.states.fanRequired
                        : copy.states.actionFailed
                    }
                    onRetry={
                      error === 'mockFailure'
                        ? () => void toggleFollow(creator.id)
                        : undefined
                    }
                    retryLabel={
                      error === 'mockFailure' ? copy.common.retry : undefined
                    }
                  />
                ) : null}
              </Fragment>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterGroup: {
    gap: spacing.xs,
  },
  chips: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingRight: spacing.sm,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
});
