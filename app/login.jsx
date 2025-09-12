import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Text style={styles.logo}>🌱 F.O.W.S.D</Text>

      {/* Title */}
      <Text style={styles.title}>Bem-vindo</Text>
      <Text style={styles.subtitle}>Entre com suas credenciais</Text>

      {/* Inputs */}
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={20} color="gray" />
        <TextInput style={styles.input} placeholder="seu@email.com" />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed-outline" size={20} color="gray" />
        <TextInput style={styles.input} placeholder="Senha" secureTextEntry />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="shield-checkmark-outline" size={20} color="gray" />
        <TextInput style={styles.input} placeholder="000000" keyboardType="numeric" />
      </View>

      {/* Forgot password */}
      <Text style={styles.forgot}>Esqueci minha senha</Text>

      {/* Login button */}
      <TouchableOpacity style={styles.primaryButton} onPress={() => router.push("/produtos")}>
        <Ionicons name="log-in-outline" size={20} color="white" />
        <Text style={styles.primaryButtonText}>Entrar</Text>
      </TouchableOpacity>

      {/* Footer */}
      <Text style={styles.footer}>🔒 Conexão segura</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20, backgroundColor: "#f9fafb" },
  logo: { fontSize: 18, fontWeight: "bold", marginBottom: 30 },
  title: { fontSize: 22, fontWeight: "bold" },
  subtitle: { fontSize: 14, color: "gray", marginBottom: 20 },
  inputContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "white", padding: 12, borderRadius: 8, width: "90%", marginBottom: 15, elevation: 1 },
  input: { marginLeft: 10, flex: 1 },
  forgot: { color: "gray", alignSelf: "flex-end", marginBottom: 20, marginRight: 20 },
  primaryButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", backgroundColor: "#111827", padding: 15, borderRadius: 8, width: "90%" },
  primaryButtonText: { color: "white", fontWeight: "bold", marginLeft: 8 },
  footer: { fontSize: 12, color: "gray", marginTop: 30 }
});
