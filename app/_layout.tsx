import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import CustomDrawer from "@/app/components/CustomDrawer";

// En production : viendra de ton contexte Auth
const user = { nom: "Kaboré", initiales: "KI", code: "SN-0042" };

export default function Layout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                drawerContent={(props) => (
                    <CustomDrawer {...props} user={user} />
                )}
                screenOptions={{ headerShown: false }}
            >
                <Drawer.Screen name="index"         options={{ title: "Accueil" }} />
                <Drawer.Screen name="interventions" options={{ title: "Interventions" }} />
                <Drawer.Screen name="compteurs"     options={{ title: "Compteurs" }} />
                <Drawer.Screen name="parametres"    options={{ title: "Paramètres" }} />
            </Drawer>
        </GestureHandlerRootView>
    );
}