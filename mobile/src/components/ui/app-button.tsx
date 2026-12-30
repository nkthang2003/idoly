import type { StyleProp, ViewStyle } from 'react-native';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import {
  border,
  colors,
  dimensions,
  interaction,
  radius,
  spacing,
} from '@/theme/tokens';

type ButtonVariant = 'primary' | 'community' | 'outline' | 'ghost';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  processing?: boolean;
  selected?: boolean;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  processing = false,
  selected,
  accessibilityHint,
  style,
  testID,
}: AppButtonProps) {
  const isDisabled = disabled || processing;
  const isFilled = variant === 'primary' || variant === 'community';
  const indicatorColor = isFilled ? colors.text.onBrand : colors.text.primary;

  return (
    <Pressable
      accessibilityHint={accessibilityHint}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ busy: processing, disabled: isDisabled, selected }}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}>
      {processing ? (
        <ActivityIndicator accessibilityElementsHidden color={indicatorColor} />
      ) : (
        <AppText
          variant="button"
          tone={isFilled ? 'onBrand' : isDisabled ? 'disabled' : 'primary'}
          style={styles.label}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: dimensions.touchTarget,
    minWidth: dimensions.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderWidth: border.default,
  },
  label: {
    textAlign: 'center',
  },
  disabled: {
    borderColor: colors.text.disabled,
    backgroundColor: colors.surface.content,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.brand.coralRose,
    borderColor: colors.brand.coralRose,
  },
  community: {
    backgroundColor: colors.brand.deepIndigo,
    borderColor: colors.brand.deepIndigo,
  },
  outline: {
    backgroundColor: colors.surface.content,
    borderColor: colors.text.primary,
  },
  ghost: {
    backgroundColor: colors.surface.content,
    borderColor: colors.surface.content,
  },
});
