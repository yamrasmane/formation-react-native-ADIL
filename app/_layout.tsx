import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
      <Stack
          screenOptions={{
            headerStyle:      { backgroundColor: '#003087' },
            headerTintColor:  '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' },
          }}
      />
      // Expo Router détecte automatiquement tous les fichiers
      // dans app/ et les ajoute au Stack — aucune déclaration manuelle
  );
}