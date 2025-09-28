import { View, StyleSheet } from "react-native";
import { Slot } from "expo-router";
import Navbar from "../components/Navbar";

export default function Layout() {
  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Navbar />
        <Slot /> {/* Renders the current page */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mainContent: { flex: 1, backgroundColor: "#f5f5f5" },
});
