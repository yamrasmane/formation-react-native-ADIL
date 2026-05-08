import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Burger from "@/app/components/Burger";

const INTERVENTIONS = [
    { id: 1, titre: 'Panne secteur Koulouba', lieu: 'Secteur 15',
        urgence: true,  icone: '⚡' },
    { id: 2, titre: 'Relevé compteur Zogona', lieu: 'Secteur 22',
        urgence: false, icone: '📟' },
    { id: 3, titre: 'Installation transformateur', lieu: 'Secteur 8',
        urgence: true, icone: '🔧' },
    { id: 4, titre: 'Câblage réseau secondaire', lieu: 'Secteur 12',
        urgence: false, icone: '🔌' },
    { id: 5, titre: 'Dépannage ligne basse tension', lieu: 'Secteur 5',
        urgence: true, icone: '⚠️' },
    { id: 6, titre: 'Entretien préventif poste', lieu: 'Secteur 18',
        urgence: false, icone: '🛠️' },
    { id: 7, titre: 'Raccordement nouveau client', lieu: 'Secteur 30',
        urgence: false, icone: '🔗' },
];

export default function InterventionsScreen() {
    return (
        <>

        <FlatList
            data={INTERVENTIONS}
            keyExtractor={i => i.id.toString()}
            contentContainerStyle={styles.liste}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.carte}
                    onPress={() => router.push(`/interventions/${item.id}`)}
                >
                    <Text style={styles.icone}>{item.icone}</Text>
                    <View style={styles.carteContenu}>
                        <Text style={styles.titre}>{item.titre}</Text>
                        <Text style={styles.detail}>📍 {item.lieu}</Text>
                    </View>
                    <View style={[styles.badge,
                        { backgroundColor: item.urgence ? '#E30613' : '#2ECC71' }]}>
                        <Text style={styles.badgeTexte}>
                            {item.urgence ? 'Urgent' : 'Normal'}
                        </Text>
                    </View>
                </TouchableOpacity>
            )}
        />
    </>);
}

const styles = StyleSheet.create({

    header:      { paddingTop: 50, paddingHorizontal: 20, paddingBottom: 16,
        backgroundColor: "#fff", borderBottomWidth: 1, borderBottomColor: "#e8ecf0" },
    liste:       { padding: 16 },
    carte:       { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
        borderRadius: 12, padding: 14, marginBottom: 12 },
    icone:       { fontSize: 24, marginRight: 12 },
    carteContenu:{ flex: 1 },
    titre:       { fontSize: 13, fontWeight: 'bold', color: '#003087' },
    detail:      { fontSize: 11, color: '#7A8FA6', marginTop: 2 },
    badge:       { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    badgeTexte:  { color: '#FFF', fontSize: 9, fontWeight: 'bold' },
});