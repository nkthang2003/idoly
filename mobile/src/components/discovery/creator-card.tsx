import { Pressable, StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import type { ActionState, CreatorProfile } from '@/domain/types';
import {
  colors,
  dimensions,
  interaction,
  radius,
  spacing,
} from '@/theme/tokens';

type CreatorCardProps = {
  creator: CreatorProfile;
  categoryNames: string[];
  following: boolean;
  actionState: ActionState;
  followDisabled?: boolean;
  followDisabledReason?: string;
  onOpen: () => void;
  onToggleFollow: () => void;
};

export function CreatorCard({
  creator,
  categoryNames,
  following,
  actionState,
  followDisabled,
  followDisabledReason,
  onOpen,
  onToggleFollow,
}: CreatorCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityLabel={copy.creator.openProfile(creator.displayName)}
        accessibilityRole="button"
        onPress={onOpen}
        style={({ pressed }) => [styles.profileTarget, pressed && styles.pressed]}>
        <Avatar displayName={creator.displayName} size={56} />
        <View style={styles.identity}>
          <AppText variant="headingSmall">{creator.displayName}</AppText>
          <AppText tone="secondary">{creator.handle}</AppText>
          <AppText variant="bodySmall" tone="secondary">
            {categoryNames.join(' · ')}
          </AppText>
        </View>
      </Pressable>
      <AppButton
        accessibilityHint={followDisabledReason}
        disabled={followDisabled}
        label={following ? copy.creator.following : copy.creator.follow}
        onPress={onToggleFollow}
        processing={actionState === 'processing'}
        selected={following}
        style={styles.followButton}
        variant={following ? 'outline' : 'primary'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.text.secondary,
    backgroundColor: colors.surface.content,
  },
  profileTarget: {
    minHeight: dimensions.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  identity: {
    flex: 1,
    gap: spacing.micro,
  },
  followButton: {
    alignSelf: 'stretch',
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});
