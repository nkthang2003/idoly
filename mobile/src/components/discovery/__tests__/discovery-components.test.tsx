import { describe, expect, it, jest } from '@jest/globals';
import { useState } from 'react';
import { fireEvent, render } from '@testing-library/react-native';

import { CreatorCard } from '@/components/discovery/creator-card';
import { FilterChip } from '@/components/discovery/filter-chip';
import { SearchField } from '@/components/discovery/search-field';
import { copy } from '@/content/vi';
import { createFixtureEntities } from '@/data/fixtures';

function SearchHarness() {
  const [value, setValue] = useState('');
  return <SearchField onChange={setValue} onClear={() => setValue('')} value={value} />;
}

describe('discovery components', () => {
  it('lets users enter and clear a search query with an accessible control', async () => {
    const view = await render(<SearchHarness />);
    const input = view.getByLabelText(copy.explore.searchLabel);

    await fireEvent.changeText(input, 'Mây Chi');
    expect(input.props.value).toBe('Mây Chi');

    await fireEvent.press(view.getByLabelText(copy.explore.clearSearch));
    expect(input.props.value).toBe('');
  });

  it('exposes selected semantics on a category chip', async () => {
    const onPress = jest.fn();
    const view = await render(
      <FilterChip id="music" label="Âm nhạc" onPress={onPress} selected />,
    );
    const chip = view.getByRole('button', { name: 'Âm nhạc' });

    expect(chip.props.accessibilityState).toEqual({ selected: true });
    await fireEvent.press(chip);
    expect(onPress).toHaveBeenCalledWith('music');
  });

  it('keeps the profile and follow actions separate', async () => {
    const creator = createFixtureEntities().creators['creator-may-chi'];
    const onOpen = jest.fn();
    const onToggleFollow = jest.fn();
    const view = await render(
      <CreatorCard
        actionState="idle"
        categoryNames={['Âm nhạc']}
        creator={creator}
        following={false}
        onOpen={onOpen}
        onToggleFollow={onToggleFollow}
      />,
    );

    await fireEvent.press(
      view.getByLabelText(copy.creator.openProfile(creator.displayName)),
    );
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onToggleFollow).not.toHaveBeenCalled();

    await fireEvent.press(
      view.getByRole('button', { name: copy.creator.follow }),
    );
    expect(onToggleFollow).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
