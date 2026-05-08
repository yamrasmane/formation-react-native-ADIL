import {View, Text, StyleSheet} from 'react-native';
import Burger from "@/app/components/Burger";
export default function CompteursScreen() {
    return (
        <View >
            <View style={styles.header}>
                <Burger title="Gestion des compteurs" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    ecran:       { flex: 1, backgroundColor: "#F4F6F9" },
    header:      { paddingTop: 50, paddingHorizontal: 20, paddingBottom: 16,
        backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#e8ecf0" },
});