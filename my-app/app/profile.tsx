import { View, Text, StyleSheet, Image } from "react-native";

export default function ProfilePage() {
  return (
    <View style={styles.page}>
      <Image
        source={{ uri: "https://i.pravatar.cc/150?img=3" }}
        style={styles.avatar}
      />
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.subtitle}>View and edit your personal info</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: "center", alignItems: "center" },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  title: { fontSize: 22, fontWeight: "bold" },
  subtitle: { marginTop: 8, fontSize: 15, color: "#555" },
});
