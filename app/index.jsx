import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
   const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
         <Ionicons name="menu" size={28} color="black" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>F.O.W.S.D</Text>
        <Ionicons name="person-outline" size={28} color="black" />
      </View>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Ionicons name="leaf-outline" size={70} color="#999" />
      </View>

      {/* Welcome */}
      <Text style={styles.welcome}>Bem-vindo ao F.O.W.S.D</Text>
      <Text style={styles.subtitle}>Tecnologia para regeneração do solo</Text>

      {/* Buttons */}
      <TouchableOpacity style={styles.primaryButton} onPress={() => router.push("/login")}>
        <Text style={styles.primaryButtonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Criar Conta</Text>
      </TouchableOpacity>

      {/* Features */}
      <View style={styles.card}>
        <Ionicons name="analytics-outline" size={24} color="black" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.cardTitle}>Análise Inteligente</Text>
          <Text style={styles.cardText}>Monitore a saúde do seu solo com tecnologia avançada</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Ionicons name="stats-chart-outline" size={24} color="black" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.cardTitle}>Acompanhamento</Text>
          <Text style={styles.cardText}>Dados em tempo real do seu terreno</Text>
        </View>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>© 2025 F.O.W.S.D. Todos os direitos reservados</Text>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", paddingVertical: 40,paddingHorizontal: 50, backgroundColor: "#f9fafb" },
  header: { flexDirection: "row", justifyContent: "space-between", width: "95%", alignItems: "center", marginTop: 10},
  headerTitle: { fontSize: 16, fontWeight: "bold" },
  logoContainer: { marginVertical: 30, alignItems: "center" },
  welcome: { fontSize: 20, fontWeight: "bold" },
  subtitle: { fontSize: 14, color: "gray", marginBottom: 20 },
  primaryButton: { backgroundColor: "#111827", padding: 15, borderRadius: 8, width: "90%", alignItems: "center", marginBottom: 10 },
  primaryButtonText: { color: "white", fontWeight: "bold" },
  secondaryButton: { borderWidth: 1, borderColor: "#111827", padding: 15, borderRadius: 8, width: "90%", alignItems: "center" },
  secondaryButtonText: { fontWeight: "bold" },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 15, borderRadius: 10, marginVertical: 8, width: "90%", elevation: 2 },
  cardTitle: { fontWeight: "bold" },
  cardText: { fontSize: 12, color: "gray" },
  footer: { fontSize: 12, color: "gray", marginTop: "auto", marginBottom: 10 }
});
