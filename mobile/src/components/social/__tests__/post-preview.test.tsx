import { describe, expect, it } from '@jest/globals';
import { render } from '@testing-library/react-native';

import { PostPreview } from '@/components/social/post-preview';
import { copy } from '@/content/vi';
import { createFixtureEntities } from '@/data/fixtures';

describe('PostPreview locked content', () => {
  it('does not mount private body text for a viewer without access', async () => {
    const post = createFixtureEntities().posts['post-may-chi-members'];
    const view = await render(<PostPreview authorName="Mây Chi" post={post} />);

    expect(view.queryByText(post.text ?? '')).toBeNull();
    expect(view.getByText(copy.social.lockedContent)).toBeTruthy();
  });
});
