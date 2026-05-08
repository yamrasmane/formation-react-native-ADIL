import { Tabs } from 'expo-router';
import { Text } from 'react-native';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor:   '#E30613',
                tabBarInactiveTintColor: '#7A8FA6',
                tabBarStyle:             { backgroundColor: '#FFFFFF' },
                headerStyle:             { backgroundColor: '#003087' },
                headerTintColor:         '#FFFFFF',
            }}
        >
            <Tabs.Screen
                name="accueil"
                options={{ title: 'Accueil',        tabBarIcon: () => <Text>🏠</Text> }}
            />
            <Tabs.Screen
                name="interventions"
                options={{ title: 'Interventions',  tabBarIcon: () => <Text>📋</Text> }}
            />
        </Tabs>
    );
}