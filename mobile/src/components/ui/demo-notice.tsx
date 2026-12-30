import { StyleSheet, View } from 'react-native';

import { copy } from '@/content/vi';
import { AppText } from '@/components/ui/app-text';
import { colors, radius, spacing } from '@/theme/tokens';

export function DemoNotice() {
  return (
    <View accessibilityRole="summary" style={styles.container}>
      <AppText variant="caption">{copy.prototype.mockData}</AppText>
      <AppText variant="bodySmall" tone="secondary">
        {copy.prototype.localOnly} {copy.prototype.visualNotValidated}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.micro,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.brand.deepIndigo,
    backgroundColor: colors.surface.content,
  },
});
