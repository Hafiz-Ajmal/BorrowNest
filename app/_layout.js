
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { RequestsProvider } from '@/context/RequestsContext';
import { ItemsProvider } from '@/context/ItemsContext';

export default function RootLayout() {
  return (
    <RequestsProvider>
      <ItemsProvider>
        <>
          <StatusBar style="dark" />

          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: '#F4F7FA',
              },
            }}
          />
        </>
      </ItemsProvider>
    </RequestsProvider>
  );
}
