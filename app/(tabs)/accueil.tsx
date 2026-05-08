import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function AccueilTab() {
    return (
        <View style={styles.ecran}>
            <View style={styles.carte}>
                <Text style={styles.titre}>Bienvenue, Agent Kaboré</Text>
                <Text style={styles.sousTitre}>3 interventions aujourd'hui</Text>
            </View>
            <TouchableOpacity style={styles.bouton}
                              onPress={() => router.push('/(tabs)/interventions')}>
                <Text style={styles.boutonTexte}>Voir mes interventions</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    ecran:       { flex: 1, padding: 20, backgroundColor: '#F4F6F9' },
    carte:       { backgroundColor: '#FFF', borderRadius: 14,
        padding: 20, marginBottom: 20 },
    titre:       { fontSize: 16, fontWeight: 'bold', color: '#003087' },
    sousTitre:   { fontSize: 12, color: '#7A8FA6', marginTop: 4 },
    bouton:      { backgroundColor: '#E30613', borderRadius: 10,
        padding: 16, alignItems: 'center' },
    boutonTexte: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
});