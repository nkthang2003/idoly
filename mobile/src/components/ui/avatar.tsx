import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import { colors, radius } from '@/theme/tokens';
import { getInitials } from '@/utils/format';

type AvatarProps = {
  displayName: string;
  size?: number;
};

export function Avatar({ displayName, size = 48 }: AvatarProps) {
  return (
    <View
      accessibilityLabel={copy.accessibility.avatar(displayName)}
      accessibilityRole="image"
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 2 },
      ]}>
      <AppText variant={size >= 64 ? 'heading' : 'headingSmall'}>
        {getInitials(displayName)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand.sunshine,
    borderColor: colors.text.primary,
    borderWidth: 1,
    borderRadius: radius.full,
  },
});
