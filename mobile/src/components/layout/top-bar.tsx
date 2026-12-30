import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import { spacing } from '@/theme/tokens';

type TopBarProps = {
  title: string;
  onBack?: () => void;
  trailing?: React.ReactNode;
};

export function TopBar({ title, onBack, trailing }: TopBarProps) {
  return (
    <View style={styles.container}>
      {onBack ? (
        <AppButton label={copy.common.back} onPress={onBack} variant="ghost" />
      ) : null}
      <AppText accessibilityRole="header" variant="heading" style={styles.title}>
        {title}
      </AppText>
      {trailing ? <View>{trailing}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    flex: 1,
  },
});
