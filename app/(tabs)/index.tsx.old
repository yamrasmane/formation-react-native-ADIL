import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function AccueilScreen() {
    return (
        <View style={styles.ecran}>
            <View style={styles.carte}>
                <Text style={styles.titre}>Bienvenue sur SONABEL</Text>
                <Text style={styles.sousTitre}>Application Terrain Agent</Text>
            </View>

            <TouchableOpacity
                style={styles.bouton}
                onPress={() => router.push('/(tabs)/interventions')}
            >
                <Text style={styles.boutonTexte}>Voir mes interventions</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    ecran:       { flex: 1, backgroundColor: '#F4F6F9',
        justifyContent: 'center', alignItems: 'center' },
    carte:       { backgroundColor: '#FFFFFF', padding: 24,
        borderRadius: 14, alignItems: 'center' },
    titre:       { fontSize: 24, fontWeight: 'bold', color: '#003087' },
    sousTitre:   { fontSize: 14, color: '#7A8FA6', marginTop: 8 },
    bouton:      { marginTop: 32, backgroundColor: '#003087',
        paddingVertical: 14, paddingHorizontal: 32, borderRadius: 10 },
    boutonTexte: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});