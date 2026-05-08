import {StyleSheet, View, Text, TextInput, TouchableOpacity, ActivityIndicator} from 'react-native';
import {useState} from "react";


export default function App() {
  const [matricule, setMatricule] = useState('');
  const [chargement, setChargement] = useState(false);

  const simulerConnexion = () => {
    setChargement(true);
    setTimeout(() => setChargement(false), 2000);
  };

  return (
      <View style={styles.ecran}>
        <Text style={styles.titre}>SONABEL</Text>
        <Text style={styles.sousTitre}>Application Terrain Agent</Text>
        <View style={styles.separateur} />

        <View style={styles.formulaire}>

          <Text style={styles.etiquette}>MATRICULE AGENT</Text>
          <TextInput
              style={styles.champ}
              placeholder="Ex : SN-0001"
              placeholderTextColor="#7A8FA6"
              //autoCapitalize="characters"
              autoCorrect={false}
              value={matricule}
              onChangeText={(value)=>setMatricule(value.toUpperCase())}
          />
          <Text style={[styles.etiquette, { marginTop: 16 }]}>MOT DE PASSE</Text>
          <TextInput
              style={styles.champ}
              placeholder="••••••••"
              placeholderTextColor="#7A8FA6"
              secureTextEntry={true}
          />

          <TouchableOpacity
              style={[styles.bouton, chargement && styles.boutonDesactive]}
              onPress={simulerConnexion}
              disabled={chargement}
          >
            {chargement
                ? <ActivityIndicator color="#FFFFFF" />
                : <Text style={styles.boutonTexte}>SE CONNECTER</Text>
            }
          </TouchableOpacity>

        </View>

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

  titre: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
  sousTitre: {
    fontSize: 12,
    color: '#A8C4E0',
    marginTop: 8,
  },
  separateur: {
    width: 50,
    height: 3,
    backgroundColor: '#E30613',
    borderRadius: 2,
    marginVertical: 24,
  },

  formulaire: {
    width: '100%',
    paddingHorizontal: 32,
  },
  etiquette: {
    fontSize: 11,
    color: '#A8C4E0',
    letterSpacing: 1.5,
    fontWeight: '600',
    marginBottom: 8,
  },
  champ: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
  },
  bouton: {
    backgroundColor: '#E30613',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 28,
  },
  boutonTexte: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 1,
  },
  boutonDesactive: {
    backgroundColor: '#7A8FA6',
  },

});