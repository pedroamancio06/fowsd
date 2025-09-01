import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={26} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 26 }} /> {/* placeholder p/ alinhamento */}
      </View>

      {/* Personalization */}
      <Text style={styles.section}>Personalization</Text>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="color-palette-outline" size={22} color="black" />
        <Text style={styles.itemText}>Theme</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="globe-outline" size={22} color="black" />
        <Text style={styles.itemText}>Language</Text>
        <Text style={styles.rightText}>English</Text>
        <Ionicons name="chevron-forward-outline" size={18} color="gray" />
      </TouchableOpacity>

      {/* System */}
      <Text style={styles.section}>System</Text>

      <View style={styles.item}>
        <Ionicons name="notifications-outline" size={22} color="black" />
        <Text style={styles.itemText}>Notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: "#ddd", true: "#4ade80" }}
        />
      </View>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="hardware-chip-outline" size={22} color="black" />
        <Text style={styles.itemText}>IoT Sensors</Text>
        <Ionicons name="chevron-forward-outline" size={18} color="gray" />
      </TouchableOpacity>

      {/* Security */}
      <Text style={styles.section}>Security</Text>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="shield-checkmark-outline" size={22} color="black" />
        <Text style={styles.itemText}>Security Settings</Text>
        <Ionicons name="chevron-forward-outline" size={18} color="gray" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Ionicons name="document-text-outline" size={22} color="black" />
        <Text style={styles.itemText}>SOX Compliance</Text>
        <Ionicons name="chevron-forward-outline" size={18} color="gray" />
      </TouchableOpacity>

      {/* Bottom Tabs */}
      <View style={styles.footerTabs}>
        <TouchableOpacity><Ionicons name="home-outline" size={24} /><Text>Home</Text></TouchableOpacity>
        <TouchableOpacity><Ionicons name="compass-outline" size={24} /><Text>Produtos</Text></TouchableOpacity>
        <TouchableOpacity><Ionicons name="settings-outline" size={24} /><Text>Carrinho</Text></TouchableOpacity>
        <TouchableOpacity><Ionicons name="person-outline" size={24} /><Text>Settings</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", padding: 15 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  title: { fontSize: 18, fontWeight: "bold" },
  section: { fontSize: 14, fontWeight: "bold", color: "gray", marginTop: 15, marginBottom: 5 },
  item: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  itemText: { flex: 1, marginLeft: 10, fontSize: 14 },
  rightText: { color: "gray", marginRight: 5 },
  footerTabs: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 10, borderTopWidth: 1, borderColor: "#ddd", backgroundColor: "#fff", marginTop: "auto" }
});
