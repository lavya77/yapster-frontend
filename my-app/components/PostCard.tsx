import { View, Text, StyleSheet } from "react-native";

export default function PostCard({ post }: { post: { user: string; content: string } }) {
  return (
    <View style={styles.card}>
      <Text style={styles.user}>{post.user}</Text>
      <Text>{post.content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#f9f9f9", padding: 15, marginBottom: 10, borderRadius: 8 },
  user: { fontWeight: "bold", marginBottom: 5 },
});
