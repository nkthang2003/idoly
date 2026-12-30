import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AccountSwitcher } from '@/components/account/account-switcher';
import { Screen } from '@/components/layout/screen';
import { ConfirmationModal } from '@/components/overlays/confirmation-modal';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { DemoNotice } from '@/components/ui/demo-notice';
import { copy } from '@/content/vi';
import { useIdolyStore } from '@/store/idoly-store';
import { selectActiveIdentity } from '@/store/selectors';
import { colors, radius, spacing } from '@/theme/tokens';

export default function ProfileScreen() {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const activeIdentity = useIdolyStore(selectActiveIdentity);
  const resetDemoData = useIdolyStore((state) => state.resetDemoData);

  const handleReset = async () => {
    setResetting(true);
    await resetDemoData();
    setResetting(false);
    setConfirmReset(false);
  };

  return (
    <Screen testID="profile-screen">
      <AppText accessibilityRole="header" variant="display">
        {copy.profile.title}
      </AppText>
      <DemoNotice />
      <View style={styles.card}>
        <AppText variant="headingSmall">{copy.profile.activeIdentity}</AppText>
        <AccountSwitcher />
        <AppText tone="secondary">{activeIdentity.handle}</AppText>
        <AppText variant="bodySmall" tone="secondary">
          {copy.profile.persistence}
        </AppText>
      </View>
      <AppButton
        label={copy.common.reset}
        onPress={() => setConfirmReset(true)}
        variant="outline"
      />
      <ConfirmationModal
        confirmLabel={copy.common.reset}
        consequence={copy.profile.resetConsequence}
        onConfirm={() => void handleReset()}
        onDismiss={() => setConfirmReset(false)}
        processing={resetting}
        title={copy.profile.resetTitle}
        visible={confirmReset}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.content,
  },
});
