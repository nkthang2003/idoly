import { beforeEach, describe, expect, it } from '@jest/globals';
import { fireEvent, render } from '@testing-library/react-native';

import { AccountSwitcher } from '@/components/account/account-switcher';
import { copy } from '@/content/vi';
import {
  DEMO_FAN_IDENTITY_ID,
  DEMO_OWNER_IDENTITY_ID,
} from '@/data/fixtures';
import { useIdolyStore } from '@/store/idoly-store';

describe('AccountSwitcher', () => {
  beforeEach(async () => {
    await useIdolyStore.getState().resetDemoData();
  });

  it('uses a visible trigger and changes the single active identity source', async () => {
    const view = await render(<AccountSwitcher />);

    await fireEvent.press(view.getByLabelText('Bảo An, Fan'));
    expect(view.getByText(copy.account.switchTitle)).toBeTruthy();

    await fireEvent.press(view.getByLabelText('Mây Chi, Creator'));
    expect(useIdolyStore.getState().session.activeIdentityId).toBe(
      DEMO_OWNER_IDENTITY_ID,
    );
    expect(
      useIdolyStore.getState().session.identities[DEMO_FAN_IDENTITY_ID].role,
    ).toBe('fan');
  });
});
