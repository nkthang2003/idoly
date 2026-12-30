import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { PointBalance } from '@/components/points/point-balance';
import { copy } from '@/content/vi';
import type {
  Community,
  CommunityActionState,
  CreatorProfile,
} from '@/domain/types';
import { colors, dimensions, radius, spacing } from '@/theme/tokens';
import { formatNumber } from '@/utils/format';

type CommunityHeaderProps = {
  community: Community;
  creator: CreatorProfile;
  joined: boolean;
  actionState: CommunityActionState;
  rankingPoints?: number;
  fanActionsEnabled: boolean;
  onJoin: () => void;
  onRequestLeave: () => void;
};

export function CommunityHeader({
  community,
  creator,
  joined,
  actionState,
  rankingPoints,
  fanActionsEnabled,
  onJoin,
  onRequestLeave,
}: CommunityHeaderProps) {
  const isProcessing = actionState === 'joining' || actionState === 'leaving';

  return (
    <View style={styles.container}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.cover}
      />
      <View style={styles.identityRow}>
        <Avatar displayName={community.name} size={64} />
        <View style={styles.identityText}>
          <AppText variant="display">{community.name}</AppText>
          <AppText tone="secondary">
            {copy.community.creatorLabel(creator.displayName)}
          </AppText>
          {typeof community.memberCount === 'number' ? (
            <AppText tabular variant="bodySmall" tone="secondary">
              {copy.community.memberCount(formatNumber(community.memberCount))}
            </AppText>
          ) : null}
        </View>
      </View>
      {community.description ? <AppText>{community.description}</AppText> : null}
      <AppButton
        accessibilityHint={
          !fanActionsEnabled
            ? copy.community.joinRequiresFan
            : joined
              ? copy.community.joinedHint
              : undefined
        }
        disabled={!fanActionsEnabled}
        label={joined ? copy.community.joined : copy.community.join}
        onPress={joined ? onRequestLeave : onJoin}
        processing={isProcessing}
        selected={joined}
        variant={joined ? 'outline' : 'community'}
      />
      {typeof rankingPoints === 'number' ? (
        <PointBalance
          kind="ranking"
          label={copy.community.rankingPoints}
          value={rankingPoints}
        />
      ) : (
        <AppText variant="bodySmall" tone="secondary">
          {copy.community.joinRequiresFan}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  cover: {
    height: dimensions.communityCover,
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
});
