import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { colors, radius, spacing } from '@/theme/tokens';

type InlineErrorProps = {
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
};

export function InlineError({ message, retryLabel, onRetry }: InlineErrorProps) {
  return (
    <View accessibilityLiveRegion="polite" accessibilityRole="alert" style={styles.container}>
      <AppText>{message}</AppText>
      {retryLabel && onRetry ? (
        <AppButton label={retryLabel} onPress={onRetry} variant="outline" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.text.primary,
    borderRadius: radius.md,
    backgroundColor: colors.surface.content,
  },
});
