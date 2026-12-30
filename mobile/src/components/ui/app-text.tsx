import type { TextProps, TextStyle } from 'react-native';
import { StyleSheet, Text } from 'react-native';

import { colors, fontFamilies, typeScale } from '@/theme/tokens';

type TextVariant =
  | 'display'
  | 'heading'
  | 'headingSmall'
  | 'bodyLarge'
  | 'body'
  | 'bodyMedium'
  | 'bodySmall'
  | 'button'
  | 'tab'
  | 'caption';

type AppTextProps = TextProps & {
  variant?: TextVariant;
  tone?: 'primary' | 'secondary' | 'disabled' | 'onBrand';
  tabular?: boolean;
};

const variantStyles: Record<TextVariant, TextStyle> = {
  display: {
    ...typeScale.display,
    fontFamily: fontFamilies.displayBold,
  },
  heading: {
    ...typeScale.heading,
    fontFamily: fontFamilies.displayBold,
  },
  headingSmall: {
    ...typeScale.headingSmall,
    fontFamily: fontFamilies.displaySemiBold,
  },
  bodyLarge: {
    ...typeScale.bodyLarge,
    fontFamily: fontFamilies.bodyRegular,
  },
  body: {
    ...typeScale.body,
    fontFamily: fontFamilies.bodyRegular,
  },
  bodyMedium: {
    ...typeScale.body,
    fontFamily: fontFamilies.bodyMedium,
  },
  bodySmall: {
    ...typeScale.bodySmall,
    fontFamily: fontFamilies.bodyRegular,
  },
  button: {
    ...typeScale.body,
    fontFamily: fontFamilies.bodySemiBold,
  },
  tab: {
    ...typeScale.tab,
    fontFamily: fontFamilies.bodySemiBold,
  },
  caption: {
    ...typeScale.caption,
    fontFamily: fontFamilies.bodySemiBold,
  },
};

const toneColors = {
  primary: colors.text.primary,
  secondary: colors.text.secondary,
  disabled: colors.text.disabled,
  onBrand: colors.text.onBrand,
} as const;

export function AppText({
  variant = 'body',
  tone = 'primary',
  tabular = false,
  style,
  ...props
}: AppTextProps) {
  return (
    <Text
      allowFontScaling
      {...props}
      style={[
        styles.base,
        variantStyles[variant],
        { color: toneColors[tone] },
        tabular && styles.tabular,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    flexShrink: 1,
  },
  tabular: {
    fontVariant: ['tabular-nums'],
  },
});
