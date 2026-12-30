import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import {
  colors,
  dimensions,
  fontFamilies,
  interaction,
  radius,
  spacing,
  typeScale,
} from '@/theme/tokens';

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
};

export function SearchField({ value, onChange, onClear }: SearchFieldProps) {
  return (
    <View style={styles.wrapper}>
      <AppText nativeID="explore-search-label" variant="bodyMedium">
        {copy.explore.searchLabel}
      </AppText>
      <View style={styles.inputRow}>
        <TextInput
          accessibilityLabelledBy="explore-search-label"
          allowFontScaling
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChange}
          placeholder={copy.explore.searchPlaceholder}
          placeholderTextColor={colors.text.secondary}
          returnKeyType="search"
          style={styles.input}
          value={value}
        />
        {value ? (
          <Pressable
            accessibilityLabel={copy.explore.clearSearch}
            accessibilityRole="button"
            onPress={onClear}
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
            <AppText variant="button">{copy.common.clear}</AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  inputRow: {
    minHeight: dimensions.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.text.primary,
    borderRadius: radius.md,
    backgroundColor: colors.surface.content,
  },
  input: {
    flex: 1,
    minHeight: dimensions.touchTarget,
    paddingHorizontal: spacing.sm,
    color: colors.text.primary,
    fontFamily: fontFamilies.bodyRegular,
    fontSize: typeScale.body.fontSize,
    lineHeight: typeScale.body.lineHeight,
  },
  clearButton: {
    minWidth: dimensions.touchTarget,
    minHeight: dimensions.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});
