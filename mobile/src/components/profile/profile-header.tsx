import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import type { ActionState, CreatorProfile } from '@/domain/types';
import { colors, dimensions, radius, spacing } from '@/theme/tokens';

type ProfileHeaderProps = {
  creator: CreatorProfile;
  isOwner: boolean;
  following: boolean;
  followState: ActionState;
  followDisabled?: boolean;
  followDisabledReason?: string;
  onToggleFollow: () => void;
  onOpenCommunity: () => void;
  onOpenMembership: () => void;
  onOpenDashboard: () => void;
};

export function ProfileHeader({
  creator,
  isOwner,
  following,
  followState,
  followDisabled,
  followDisabledReason,
  onToggleFollow,
  onOpenCommunity,
  onOpenMembership,
  onOpenDashboard,
}: ProfileHeaderProps) {
  const hasCommunity = Boolean(creator.communityId);

  return (
    <View style={styles.container}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.cover}
      />
      <View style={styles.identityRow}>
        <Avatar displayName={creator.displayName} size={dimensions.avatar} />
        <View style={styles.identityText}>
          <AppText variant="display">{creator.displayName}</AppText>
          <AppText tone="secondary">{creator.handle}</AppText>
        </View>
      </View>
      {creator.bio ? <AppText variant="bodyLarge">{creator.bio}</AppText> : null}

      {isOwner ? (
        <View style={styles.ownerBlock}>
          <AppText variant="bodyMedium">{copy.creator.ownerMode}</AppText>
          <AppButton
            label={copy.creator.dashboard}
            onPress={onOpenDashboard}
            variant="outline"
          />
        </View>
      ) : (
        <AppButton
          accessibilityHint={followDisabledReason}
          disabled={followDisabled}
          label={following ? copy.creator.following : copy.creator.follow}
          onPress={onToggleFollow}
          processing={followState === 'processing'}
          selected={following}
          variant={following ? 'outline' : 'primary'}
        />
      )}

      <View style={styles.actions}>
        <AppButton
          accessibilityHint={!hasCommunity ? copy.creator.noCommunity : undefined}
          disabled={!hasCommunity}
          label={copy.creator.community}
          onPress={onOpenCommunity}
          style={styles.action}
          variant="community"
        />
        <AppButton
          accessibilityHint={copy.creator.membershipPending}
          disabled
          label={copy.creator.membership}
          onPress={onOpenMembership}
          style={styles.action}
          variant="outline"
        />
      </View>
      {!hasCommunity ? (
        <AppText variant="bodySmall" tone="secondary">
          {copy.creator.noCommunity}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  cover: {
    height: dimensions.profileCover,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.cardOnContent,
    borderWidth: 1,
    borderColor: colors.text.disabled,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  identityText: {
    flex: 1,
    gap: spacing.micro,
  },
  ownerBlock: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.brand.deepIndigo,
    backgroundColor: colors.surface.content,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  action: {
    flexGrow: 1,
    flexBasis: 140,
  },
});
