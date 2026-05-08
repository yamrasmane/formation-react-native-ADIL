import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { useState } from 'react';



export default function HomeScreen() {
    const [connexionEnCours, setConnexionEnCours] = useState(false);

    const simulerConnexion = () => {
        setConnexionEnCours(true);
        setTimeout(() => setConnexionEnCours(false), 2000);
    };

    return (
        <View style={styles.ecran}>

            <Image
                source={require('../../assets/images/sonabel.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            <Text style={styles.titre}>SONABEL</Text>

            <Text style={styles.sousTitre}>
                Société Nationale d'Électricité du Burkina
            </Text>

            <View style={styles.separateur} />

            <Text style={styles.nomApp}>Application Terrain Agent</Text>

            {/*<TouchableOpacity*/}
            {/*    style={styles.bouton}*/}
            {/*    onPress={() => console.log("Bouton connexion appuyé !")}*/}
            {/*>*/}
            {/*    <Text style={styles.boutonTexte}>Se connecter</Text>*/}
            {/*</TouchableOpacity>*/}

            <TouchableOpacity
                style={[styles.bouton, connexionEnCours && styles.boutonDesactive]}
                onPress={simulerConnexion}
                disabled={connexionEnCours}
            >
                <Text style={styles.boutonTexte}>
                    {connexionEnCours ? "Connexion en cours..." : "Se connecter"}
                </Text>
            </TouchableOpacity>

            <View style={styles.statutContainer}>
                <View style={styles.statutPoint} />
                <Text style={styles.statutTexte}>Système opérationnel</Text>
            </View>

            <Text style={styles.version}>v1.0 — Formation React Native</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    ecran: {
        flex: 1,
        backgroundColor: '#003087',
        alignItems: 'center',
        justifyContent: 'center',
    },
    texte: {
        color: '#FFFFFF',
        fontSize: 20,
    },
    // Style du sous-titre
    sousTitre: {
        fontSize: 13, // Taille du texte
        color: '#A8C4E0', // Couleur bleu clair
        textAlign: 'center', // Centre le texte
        marginTop: 8, // Espace au-dessus du sous-titre
        lineHeight: 20, // Hauteur entre les lignes
    },

    // Style de la petite ligne de séparation
    separateur: {
        width: 60, // Largeur de la ligne
        height: 3, // Hauteur de la ligne
        backgroundColor: '#E30613', // Couleur rouge
        borderRadius: 2, // Arrondit les coins de la ligne
        marginVertical: 28, // Espace au-dessus et en dessous
    },

    // Style du nom de l'application
    nomApp: {
        fontSize: 16, // Taille du texte
        color: '#FFFFFF', // Couleur blanche
        fontWeight: '500', // Texte semi-gras
        marginBottom: 40, // Espace sous le nom de l'application
    },

    // Style du bouton
    bouton: {
        backgroundColor: '#E30613', // Couleur de fond rouge
        paddingVertical: 16, // Espace intérieur en haut et en bas
        paddingHorizontal: 48, // Espace intérieur à gauche et à droite
        borderRadius: 8, // Coins arrondis
        width: '60%', // Le bouton prend toute la largeur disponible
        alignItems: 'center', // Centre le texte dans le bouton
    },

    // Style du texte du bouton
    boutonTexte: {
        color: '#FFFFFF', // Couleur blanche
        fontSize: 16, // Taille du texte
        fontWeight: 'bold', // Texte en gras
        letterSpacing: 1, // Espace entre les lettres
    },

    // Style du texte de version en bas de l'écran
    version: {
        position: 'absolute', // Position indépendante des autres éléments
        bottom: 32, // Place le texte à 32 pixels du bas
        fontSize: 11, // Petite taille du texte
        color: '#5A80A8', // Couleur bleu-gris
    },
    titre:{
        fontSize: 25, // Taille du texte
        color: '#A8C4E0', // Couleur bleu clair
        textAlign: 'center'

    },

    logo:{
        width: 250,
        height: 200
    },

    statutContainer: {
        flexDirection: 'row', // Place les éléments sur une même ligne
        alignItems: 'center', // Centre verticalement le point et le texte
        gap: 8, // Ajoute un espace entre le point et le texte
        marginTop: 24, // Ajoute un espace au-dessus du bloc statut
    },

    statutPoint: {
        width: 10, // Largeur du point
        height: 10, // Hauteur du point
        borderRadius: 5, // Rend le point circulaire
        backgroundColor: '#2ECC71', // Couleur verte du point
    },

    statutTexte: {
        fontSize: 13, // Taille du texte
        color: '#A8C4E0', // Couleur bleu clair du texte
    },

    boutonDesactive: { backgroundColor: '#7A8FA6', opacity: 0.7 },

});