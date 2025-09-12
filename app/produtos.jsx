import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Animated, Easing, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useCart } from "../context/CartContext";

const produtosData = [
  { id: "1", nome: "Kit IoT Soil Monitor Pro", preco: 2499.00, descricao: "Sistema de monitoramento", icone: "hardware-chip-outline" },
  { id: "2", nome: "Drone Agrícola Scanner", preco: 5999.00, descricao: "Drone multispectral", icone: "scan-outline" },
  { id: "3", nome: "Plano Análise Premium", preco: 1299.00, descricao: "Relatório detalhado", icone: "flask-outline" }
];

export default function ProdutosScreen() {
  const { adicionarProduto } = useCart();
  const [buscaAtiva, setBuscaAtiva] = useState(false);
  const [query, setQuery] = useState("");

  const produtosFiltrados = produtosData.filter((p) =>
    p.nome.toLowerCase().includes(query.toLowerCase())
  );

  // animação para o toast
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastY = useRef(new Animated.Value(50)).current;

  const mostrarToast = () => {
    toastOpacity.setValue(0);
    toastY.setValue(50);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(toastY, { toValue: 0, duration: 300, easing: Easing.out(Easing.ease), useNativeDriver: true }),
      ]),
      Animated.delay(1000),
      Animated.parallel([
        Animated.timing(toastOpacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(toastY, { toValue: -30, duration: 300, useNativeDriver: true }),
      ])
    ]).start();
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Ionicons name={item.icone} size={40} color="#999" />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
      </View>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          adicionarProduto(item);
          mostrarToast();
        }}
      >
        <Text style={styles.addButtonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Soluções Agro</Text>
        <TouchableOpacity onPress={() => setBuscaAtiva(!buscaAtiva)}>
          <Ionicons name="search-outline" size={26} color="black" />
        </TouchableOpacity>
      </View>

      {/* Campo de busca */}
      {buscaAtiva && (
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar produto..."
          value={query}
          onChangeText={setQuery}
        />
      )}

      {/* Lista */}
      <FlatList data={produtosFiltrados} keyExtractor={(item) => item.id} renderItem={renderItem} />

      {/* Toast animado */}
      <Animated.View
        style={[
          styles.toast,
          { opacity: toastOpacity, transform: [{ translateY: toastY }] }
        ]}
      >
        <Ionicons name="checkmark-circle-outline" size={20} color="white" />
        <Text style={styles.toastText}>Produto adicionado</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 15 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  searchInput: { backgroundColor: "#fff", padding: 10, borderRadius: 8, marginBottom: 10 },
  card: { flexDirection: "row", alignItems: "center", padding: 15, marginBottom: 10, backgroundColor: "#fff", borderRadius: 8 },
  nome: { fontWeight: "bold" },
  descricao: { fontSize: 12, color: "gray" },
  preco: { fontWeight: "bold", marginTop: 5 },
  addButton: { backgroundColor: "#111827", padding: 10, borderRadius: 6 },
  addButtonText: { color: "#fff" },
  toast: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "#111827",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center"
  },
  toastText: { color: "white", marginLeft: 8, fontWeight: "bold" }
});
