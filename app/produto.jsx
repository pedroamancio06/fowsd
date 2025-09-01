import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const produtos = [
  {
    id: "1",
    nome: "Kit IoT Soil Monitor Pro",
    descricao: "Sistema completo de monitoramento do solo com sensores de umidade e nutrientes",
    preco: 2499.00,
    icone: "hardware-chip-outline"
  },
  {
    id: "2",
    nome: "Drone Agrícola Scanner",
    descricao: "Drone especializado em mapeamento e análise do solo com câmera multiespectral",
    preco: 5999.00,
    icone: "scan-outline"
  },
  {
    id: "3",
    nome: "Plano Análise Premium",
    descricao: "Análise completa do solo com relatório detalhado e recomendações personalizadas",
    preco: 1299.00,
    icone: "flask-outline"
  }
];

export default function ProdutosScreen() {
  const router = useRouter();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Ícone / Imagem placeholder */}
      <View style={styles.imagePlaceholder}>
        <Ionicons name={item.icone} size={40} color="#999" />
      </View>

      {/* Informações */}
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.descricao}>{item.descricao}</Text>
        <Text style={styles.preco}>R$ {item.preco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>

      {/* Botão adicionar */}
      <TouchableOpacity style={styles.addButton} onPress={() => router.push("/carrinho")}>
        <Text style={styles.addButtonText}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="menu" size={26} color="black" />
        <Text style={styles.title}>Soluções Agro</Text>
        <Ionicons name="search-outline" size={26} color="black" />
      </View>

      {/* Filtros */}
      <View style={styles.filters}>
        <TouchableOpacity style={styles.filterButton}>
          <Text>Categoria</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text>Ordenar por</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de Produtos */}
      <FlatList
        data={produtos}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Footer Tabs */}
      <View style={styles.footerTabs}>
        <TouchableOpacity><Ionicons name="home-outline" size={24} /><Text>Início</Text></TouchableOpacity>
        <TouchableOpacity><Ionicons name="pricetags-outline" size={24} /><Text>Produtos</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/carrinho")}><Ionicons name="cart-outline" size={24} /><Text>Carrinho</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/settings")}><Ionicons name="person-outline" size={24} /><Text>Perfil</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 15 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  filters: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  filterButton: { backgroundColor: "#fff", padding: 10, borderRadius: 6, elevation: 2 },
  card: { backgroundColor: "#fff", borderRadius: 10, padding: 15, marginBottom: 15, elevation: 3 },
  imagePlaceholder: { height: 120, backgroundColor: "#f0f0f0", borderRadius: 8, justifyContent: "center", alignItems: "center" },
  info: { marginVertical: 10 },
  nome: { fontWeight: "bold" },
  descricao: { color: "gray", fontSize: 12 },
  preco: { fontWeight: "bold", marginTop: 5 },
  addButton: { backgroundColor: "#111827", padding: 8, borderRadius: 6, alignSelf: "flex-start" },
  addButtonText: { color: "#fff", fontWeight: "bold" },
  footerTabs: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 10, borderTopWidth: 1, borderColor: "#ddd", backgroundColor: "#fff" }
});
