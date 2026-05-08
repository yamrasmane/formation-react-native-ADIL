import { StyleSheet, View, Text } from 'react-native';

export default function Dashboard() {
    return (
        <View style={styles.ecran}>

            <View style={styles.entete}>
                <Text style={styles.bonjour}>Bonjour,</Text>
                <Text style={styles.nomAgent}>Agent Kaboré</Text>
                <Text style={styles.date}>Mardi 3 juin 2025</Text>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    ecran: {
        flex: 1,
        backgroundColor: '#F4F6F9',
    },
    entete: {
        backgroundColor: '#003087',
        paddingTop: 56,
        paddingBottom: 28,
        paddingHorizontal: 24,
    },
    bonjour: {
        fontSize: 14,
        color: '#A8C4E0',
    },
    nomAgent: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginTop: 2,
    },
    date: {
        fontSize: 12,
        color: '#7BAED4',
        marginTop: 6,
    },
});