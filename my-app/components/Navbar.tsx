import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      <Text style={styles.logo}>Yapster</Text>

      <View style={styles.icons}>
        <TouchableOpacity style={styles.icon}>
          <Ionicons name="search" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon}>
          <Ionicons name="notifications" size={22} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.icon}>
          <Ionicons name="person-circle" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e1e2f",
    padding: 12,
  },
  logo: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  icons: {
    flexDirection: "row",
  },
  icon: {
    marginLeft: 15,
  },
});
