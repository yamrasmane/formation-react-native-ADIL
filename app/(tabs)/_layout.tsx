import { Tabs } from 'expo-router';

export default function TabLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: 'Accueil' }} />
            {/*<Tabs.Screen name="two" options={{ title: 'Explorer' }} />*/}
        </Tabs>
    );
}