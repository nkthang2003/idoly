import { Pressable, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import {
  colors,
  dimensions,
  interaction,
  radius,
  spacing,
} from '@/theme/tokens';

type FilterChipProps = {
  id: string;
  label: string;
  selected: boolean;
  onPress: (id: string) => void;
};

export function FilterChip({ id, label, selected, onPress }: FilterChipProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => onPress(id)}
      style={({ pressed }) => [
        styles.base,
        selected ? styles.selected : styles.unselected,
        pressed && styles.pressed,
      ]}>
      <AppText variant="button" tone={selected ? 'onBrand' : 'primary'}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: dimensions.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  selected: {
    borderColor: colors.brand.deepIndigo,
    backgroundColor: colors.brand.deepIndigo,
  },
  unselected: {
    borderColor: colors.text.secondary,
    backgroundColor: colors.surface.content,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});
