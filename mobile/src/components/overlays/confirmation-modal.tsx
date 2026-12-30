import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import { colors, radius, spacing } from '@/theme/tokens';

type ConfirmationModalProps = {
  visible: boolean;
  title: string;
  consequence: string;
  confirmLabel: string;
  processing?: boolean;
  onConfirm: () => void;
  onDismiss: () => void;
};

export function ConfirmationModal({
  visible,
  title,
  consequence,
  confirmLabel,
  processing = false,
  onConfirm,
  onDismiss,
}: ConfirmationModalProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onDismiss}
      statusBarTranslucent
      transparent
      visible={visible}>
      <View style={styles.root}>
        <Pressable
          accessibilityLabel={copy.common.close}
          accessibilityRole="button"
          onPress={onDismiss}
          style={StyleSheet.absoluteFill}
        />
        <View accessibilityViewIsModal style={styles.dialog}>
          <AppText accessibilityRole="header" variant="heading">
            {title}
          </AppText>
          <AppText>{consequence}</AppText>
          <View style={styles.actions}>
            <AppButton
              disabled={processing}
              label={copy.common.cancel}
              onPress={onDismiss}
              style={styles.action}
              variant="outline"
            />
            <AppButton
              label={confirmLabel}
              onPress={onConfirm}
              processing={processing}
              style={styles.action}
              variant="outline"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.sm,
    backgroundColor: colors.overlay.dialog,
  },
  dialog: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface.content,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  action: {
    flexGrow: 1,
    flexBasis: 120,
  },
});
