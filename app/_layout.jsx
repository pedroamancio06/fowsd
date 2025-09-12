import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CartProvider } from "../context/CartContext.jsx";

function CustomHeader() {
  const navigation = useNavigation();
  const router = useRouter();

  {/*const CustomLogo = () => (
    <View style={styles.logoContainer}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path d="M12 16s-3-2-3-5a3 3 0 016 0c0 3-3 5-3 5z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        <path d="M12 14c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
      </svg>
    </View>
  );*/}

  return (
    <View style={styles.headerContainer}>
      {/* Menu hambúrguer → abre Drawer corretamente */}
      <TouchableOpacity onPress={() => navigation.openDrawer()}>
        <Ionicons
          name="menu-outline"
          size={26}
          color="#111827"
          style={styles.iconLeft}
        />
      </TouchableOpacity>
      
      {/* Título centralizado com a logo */}
      <View style={styles.titleContainer}>
        {/*<CustomLogo />*/}
        <Text style={styles.headerTitle}>🌱 F.O.W.S.D</Text>
      </View>

      {/* Ícones de busca e carrinho */}
      <View style={styles.rightIconsContainer}>
        {/*<TouchableOpacity>
          <Ionicons
            name="search-outline"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>*/}
        <TouchableOpacity onPress={() => router.push('carrinho')} style={{ marginLeft: 15 }}>
          <Ionicons
            name="cart-outline"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <Drawer
        screenOptions={{
          header: () => <CustomHeader />, // 👈 nosso header centralizado
          drawerActiveTintColor: "#111827",
          drawerLabelStyle: { fontSize: 15 },
        }}
      >
        <Drawer.Screen name="index" options={{ title: "Home", drawerIcon: ({ color, size }) => (<Ionicons name="home-outline" size={size} color={color} />), }} />
        <Drawer.Screen name="produtos" options={{ title: "Produtos", drawerIcon: ({ color, size }) => (<Ionicons name="pricetags-outline" size={size} color={color} />), }} />
        <Drawer.Screen name="carrinho" options={{ title: "Carrinho", drawerIcon: ({ color, size }) => (<Ionicons name="cart-outline" size={size} color={color} />), }} />
        <Drawer.Screen name="settings" options={{ title: "Configurações", drawerIcon: ({ color, size }) => (<Ionicons name="settings-outline" size={size} color={color} />), }} />
        <Drawer.Screen name="login" options={{ headerShown: false, drawerItemStyle: { display: "none" }, }} />
      </Drawer>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: "#fff",
    elevation: 4,
    shadowOpacity: 0.1,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  logoContainer: {
    width: 28,
    height: 28,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rightIconsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconLeft: { marginRight: 15 },
  iconRight: { marginLeft: 15 },
});