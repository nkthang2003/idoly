import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';

import { Avatar } from '@/components/ui/avatar';
import { AppButton } from '@/components/ui/app-button';
import { AppText } from '@/components/ui/app-text';
import { copy } from '@/content/vi';
import type { Role } from '@/domain/types';
import { selectActiveIdentity } from '@/store/selectors';
import { useIdolyStore } from '@/store/idoly-store';
import {
  colors,
  dimensions,
  interaction,
  radius,
  spacing,
} from '@/theme/tokens';

const roleLabel: Record<Role, string> = {
  fan: copy.account.fanRole,
  creator: copy.account.creatorRole,
  moderator: copy.account.moderatorRole,
};

export function AccountSwitcher() {
  const [visible, setVisible] = useState(false);
  const activeIdentity = useIdolyStore(selectActiveIdentity);
  const identities = useIdolyStore(
    useShallow((state) =>
      state.session.selectableIdentityIds.map(
        (id) => state.session.identities[id],
      ),
    ),
  );
  const switchIdentity = useIdolyStore((state) => state.switchIdentity);

  const close = () => setVisible(false);
  const selectIdentity = (identityId: string) => {
    switchIdentity(identityId);
    close();
  };

  return (
    <>
      <Pressable
        accessibilityHint={copy.account.switchAction}
        accessibilityLabel={`${activeIdentity.displayName}, ${roleLabel[activeIdentity.role]}`}
        accessibilityRole="button"
        onPress={() => setVisible(true)}
        style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}>
        <Avatar displayName={activeIdentity.displayName} size={40} />
        <View style={styles.triggerText}>
          <AppText variant="bodyMedium">{activeIdentity.displayName}</AppText>
          <AppText variant="bodySmall" tone="secondary">
            {roleLabel[activeIdentity.role]} · {copy.account.change}
          </AppText>
        </View>
      </Pressable>

      <Modal
        animationType="slide"
        onRequestClose={close}
        statusBarTranslucent
        transparent
        visible={visible}>
        <View style={styles.modalRoot}>
          <Pressable
            accessibilityLabel={copy.common.close}
            accessibilityRole="button"
            onPress={close}
            style={StyleSheet.absoluteFill}
          />
          <View accessibilityViewIsModal style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <AppText accessibilityRole="header" variant="heading">
                {copy.account.switchTitle}
              </AppText>
              <AppButton label={copy.common.close} onPress={close} variant="ghost" />
            </View>
            {identities.map((identity) => {
              const selected = identity.id === activeIdentity.id;
              return (
                <Pressable
                  accessibilityLabel={`${identity.displayName}, ${roleLabel[identity.role]}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  key={identity.id}
                  onPress={() => selectIdentity(identity.id)}
                  style={({ pressed }) => [
                    styles.option,
                    selected && styles.selectedOption,
                    pressed && styles.pressed,
                  ]}>
                  <Avatar displayName={identity.displayName} size={48} />
                  <View style={styles.optionText}>
                    <AppText variant="bodyMedium">{identity.displayName}</AppText>
                    <AppText variant="bodySmall" tone="secondary">
                      {copy.account.roleLabel(roleLabel[identity.role])}
                    </AppText>
                    {selected ? (
                      <AppText variant="caption">{copy.account.active}</AppText>
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    minHeight: dimensions.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.text.secondary,
    backgroundColor: colors.surface.content,
  },
  triggerText: {
    flex: 1,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.overlay.dialog,
  },
  sheet: {
    gap: spacing.xs,
    padding: spacing.sm,
    paddingBottom: spacing.lg,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    backgroundColor: colors.surface.content,
  },
  sheetHeader: {
    minHeight: dimensions.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  option: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.text.disabled,
  },
  selectedOption: {
    borderColor: colors.brand.deepIndigo,
  },
  optionText: {
    flex: 1,
    gap: spacing.micro,
  },
  pressed: {
    opacity: interaction.pressedOpacity,
  },
});
