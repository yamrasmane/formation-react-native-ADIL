import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { Text } from 'react-native';

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                screenOptions={{
                    drawerStyle:             { backgroundColor: '#003087' },
                    drawerActiveTintColor:   '#FFFFFF',
                    drawerInactiveTintColor: '#A8C4E0',
                    headerStyle:             { backgroundColor: '#003087' },
                    headerTintColor:         '#FFFFFF',
                }}
            >
                <Drawer.Screen
                    name="(tabs)"         // ← pointe vers le groupe (tabs) entier
                    options={{ drawerLabel: 'Accueil',     drawerIcon: () => <Text>🏠</Text> }}
                />
                <Drawer.Screen
                    name="compteurs"
                    options={{ drawerLabel: 'Compteurs',   drawerIcon: () => <Text>📟</Text> }}
                />
                <Drawer.Screen
                    name="parametres"
                    options={{ drawerLabel: 'Paramètres',  drawerIcon: () => <Text>⚙️</Text> }}
                />
                <Drawer.Screen
                    name="interventions/[id]"
                    options={{ drawerItemStyle:{display: 'none'} }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}