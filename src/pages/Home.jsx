import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function Home() {
  return (
    <SafeAreaView style={styles.safeArea}> 
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View>
            <Ionicons name="flag-outline" size={28} color="#3b82f6" />
          </View>
          <Text style={styles.text}>
            Brindar a nuestros clientes un servicio de parqueadero seguro, ágil y confiable,
            garantizando comodiad y atención de calidad, con un compromiso de constante hacia
            la innovación y la satisfacció del usuario.
          </Text>
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="eye-outline" size={28} color="#3b82f6" />
            <Text style={styles.tittle}>Vision</Text>
          </View>
          <Text style={styles.text}>
            Ser el parqueadero líder en la región por nuestra eficiencia, tecnología acanzada y atención
            excepcional, contribuyendo a la movilidad urbana de forma sostenible y moderna
          </Text>  
        </View>
        <View style={styles.card}>
          <View style={styles.row}>
            <Ionicons name="layers-outline" size={28} color="#3b82f6" />
            <Text style={styles.tittle}>Valores</Text>
          </View> 
          {["Responsabilidad", "Compromiso", "Innocación", "Seguridad", "Sostenibilidad"].map((valor, index) => (
            <View key={index} style={styles.valorItem}>
              <Ionicons name="chevron-forward-outline" size={18} color="#3b82f6" />
              <Text style={styles.valorText}>{valor}</Text>
            </View>
          ))} 
        </View>
      </ScrollView>
    </SafeAreaView>
  );

}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0a0f1a",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 10,
  },
  tittle: {
    fontSize: 20,
    color: "#ffffff",
    fontWeight: "700",
  },
  text: {
    fontSize: 15,
    color: "#cbd5e1",
    marginTop: 4,
    lineHeight: 22,
  },
  valorItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },
  valorText: {
    color: "#cbd5e1",
    fontSize: 15,
    marginLeft: 6,
  }
});

export default Home;
