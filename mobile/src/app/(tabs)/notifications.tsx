import { Screen } from '@/components/layout/screen';
import { AppText } from '@/components/ui/app-text';
import { DemoNotice } from '@/components/ui/demo-notice';
import { EmptyState } from '@/components/ui/empty-state';
import { copy } from '@/content/vi';

export default function NotificationsScreen() {
  return (
    <Screen testID="notifications-screen">
      <AppText accessibilityRole="header" variant="display">
        {copy.notifications.title}
      </AppText>
      <DemoNotice />
      <EmptyState
        body={`${copy.notifications.body} ${copy.prototype.slicePending}`}
        title={copy.common.notAvailable}
      />
    </Screen>
  );
}
