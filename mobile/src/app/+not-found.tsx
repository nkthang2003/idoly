import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/screen';
import { AppButton } from '@/components/ui/app-button';
import { EmptyState } from '@/components/ui/empty-state';
import { copy } from '@/content/vi';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen>
      <EmptyState title={copy.states.notFound} />
      <AppButton
        label={copy.nav.home}
        onPress={() => router.replace('/(tabs)/home')}
        variant="outline"
      />
    </Screen>
  );
}
