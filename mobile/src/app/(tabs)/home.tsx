import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AccountSwitcher } from '@/components/account/account-switcher';
import { Screen } from '@/components/layout/screen';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { DemoNotice } from '@/components/ui/demo-notice';
import { copy } from '@/content/vi';
import { selectActiveIdentity } from '@/store/selectors';
import { useIdolyStore } from '@/store/idoly-store';
import { colors, radius, spacing } from '@/theme/tokens';

export default function HomeScreen() {
  const router = useRouter();
  const activeIdentity = useIdolyStore(selectActiveIdentity);

  return (
    <Screen testID="home-screen">
      <View style={styles.header}>
        <AppText accessibilityRole="header" variant="display">
          {copy.home.title}
        </AppText>
        <AccountSwitcher />
      </View>
      <DemoNotice />
      <View style={styles.hero}>
        <AppText variant="heading">
          {copy.home.greeting(activeIdentity.displayName)}
        </AppText>
        <AppText variant="bodyLarge" tone="secondary">
          {copy.home.description}
        </AppText>
        <AppButton
          label={copy.home.exploreAction}
          onPress={() => router.push('/(tabs)/explore')}
          variant="primary"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm,
  },
  hero: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.content,
  },
});
