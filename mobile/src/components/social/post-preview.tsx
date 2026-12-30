import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import type { Post } from '@/domain/types';
import { colors, radius, spacing } from '@/theme/tokens';
import { formatNumber } from '@/utils/format';

type PostPreviewProps = {
  post: Post;
  authorName: string;
};

export function PostPreview({ post, authorName }: PostPreviewProps) {
  const isPublic = post.visibility.kind === 'public';

  return (
    <View style={styles.card}>
      <AppText variant="headingSmall">{authorName}</AppText>
      <AppText variant="caption" tone="secondary">
        {post.kind === 'announcement'
          ? copy.social.announcementMock
          : copy.social.postMock}
      </AppText>
      {isPublic ? (
        <AppText>{post.text}</AppText>
      ) : (
        <AppText>{copy.social.lockedContent}</AppText>
      )}
      <View
        accessibilityLabel={copy.social.interactionSummary}
        style={styles.metrics}>
        <AppText tabular variant="bodySmall" tone="secondary">
          {copy.social.likes(formatNumber(post.likeCount))}
        </AppText>
        <AppText tabular variant="bodySmall" tone="secondary">
          {copy.social.comments(formatNumber(post.commentCount))}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.xs,
    padding: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.content,
    borderWidth: 1,
    borderColor: colors.text.disabled,
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
});
