
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { RequestsProvider } from '@/context/RequestsContext';

export default function RootLayout() {
  return (
    <RequestsProvider>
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
    </RequestsProvider>
  );
}
