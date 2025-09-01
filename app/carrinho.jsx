import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CarrinhoScreen() {
  const router = useRouter();

  const [carrinho, setCarrinho] = useState([
    { id: "1", nome: "Produto 1", preco: 129.9, quantidade: 2 },
    { id: "2", nome: "Produto 2", preco: 79.9, quantidade: 1 },
  ]);

  const atualizarQuantidade = (id, delta) => {
    setCarrinho(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantidade: Math.max(1, item.quantidade + delta) }
          : item
      )
    );
  };

  const removerProduto = (id) => {
    setCarrinho(prev => prev.filter(item => item.id !== id));
  };

  const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={26} />
        </TouchableOpacity>
        <Text style={styles.title}>Carrinho de Compras</Text>
        <View style={{ width: 26 }} /> {/* Placeholder para alinhamento */}
      </View>

      {/* Lista de produtos */}
      {carrinho.map(item => (
        <View key={item.id} style={styles.card}>
          <View style={{ flex: 1 }}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
          </View>

          {/* Quantidade */}
          <View style={styles.quantidadeContainer}>
            <TouchableOpacity onPress={() => atualizarQuantidade(item.id, -1)}>
              <Text style={styles.quantidadeButton}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantidade}>{item.quantidade}</Text>
            <TouchableOpacity onPress={() => atualizarQuantidade(item.id, 1)}>
              <Text style={styles.quantidadeButton}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Remover */}
          <TouchableOpacity onPress={() => removerProduto(item.id)}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Ionicons name="trash-outline" size={20} color="red" />
              <Text style={styles.remover}>Remover</Text>
            </View>
          </TouchableOpacity>
        </View>
      ))}

      {/* Info */}
      <Text style={styles.seguro}>🔒 Compra 100% segura</Text>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.total}>Total do pedido: R$ {total.toFixed(2)}</Text>
        <TouchableOpacity style={styles.finalizarButton}>
          <Ionicons name="lock-closed-outline" size={20} color="white" />
          <Text style={styles.finalizarText}>Finalizar Pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 15 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "bold" },
  card: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 15, elevation: 2 },
  nome: { fontWeight: "bold" },
  preco: { color: "gray" },
  quantidadeContainer: { flexDirection: "row", alignItems: "center" },
  quantidadeButton: { fontSize: 20, paddingHorizontal: 10, color: "#111827" },
  quantidade: { fontSize: 16, marginHorizontal: 5 },
  remover: { color: "red", marginLeft: 5, fontSize: 12 },
  seguro: { textAlign: "center", color: "gray", marginTop: 10 },
  footer: { marginTop: "auto" },
  total: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  finalizarButton: { flexDirection: "row", justifyContent: "center", alignItems: "center", backgroundColor: "#111827", padding: 15, borderRadius: 8 },
  finalizarText: { color: "white", fontWeight: "bold", marginLeft: 8 }
});
