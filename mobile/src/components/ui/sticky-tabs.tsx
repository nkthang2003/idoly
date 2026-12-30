import { ScrollView, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import {
  colors,
  dimensions,
  interaction,
  spacing,
} from '@/theme/tokens';

type TabItem = {
  id: string;
  label: string;
};

type StickyTabsProps = {
  tabs: TabItem[];
  selectedId: string;
  onSelect: (id: string) => void;
  accessibilityLabel: string;
};

export function StickyTabs({
  tabs,
  selectedId,
  onSelect,
  accessibilityLabel,
}: StickyTabsProps) {
  return (
    <ScrollView
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="tablist"
      horizontal
      showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {tabs.map((tab) => {
          const selected = selectedId === tab.id;
          return (
            <Pressable
              accessibilityLabel={tab.label}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              key={tab.id}
              onPress={() => onSelect(tab.id)}
              style={({ pressed }) => [
                styles.tab,
                selected && styles.selected,
                pressed && styles.pressed,
              ]}>
              <AppText variant="tab">{tab.label}</AppText>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: dimensions.touchTarget,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.text.disabled,
  },
  tab: {
    minHeight: dimensions.touchTarget,
    minWidth: dimensions.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  selected: {
    borderBottomColor: colors.brand.deepIndigo,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});
