import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { colors, radius, spacing } from '@/theme/tokens';
import { formatNumber } from '@/utils/format';

type PointBalanceProps = {
  kind: 'ranking' | 'redeemable';
  value: number;
  label: string;
};

export function PointBalance({ kind, value, label }: PointBalanceProps) {
  return (
    <View
      accessibilityLabel={`${label}: ${formatNumber(value)}`}
      accessibilityRole="text"
      style={styles.container}>
      <AppText variant="caption">{label}</AppText>
      <AppText
        tabular
        variant="heading"
        style={kind === 'ranking' ? styles.ranking : styles.redeemable}>
        {formatNumber(value)}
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
    borderColor: colors.text.primary,
    backgroundColor: colors.brand.sunshine,
  },
  ranking: {
    color: colors.text.primary,
  },
  redeemable: {
    color: colors.text.primary,
  },
});
