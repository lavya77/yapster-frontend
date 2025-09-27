import { View, FlatList, StyleSheet } from "react-native";
import PostCard from "../../components/PostCard";

const dummyPosts = [
  { id: "1", user: "Ravi", content: "Hello world!" },
  { id: "2", user: "Anita", content: "Just joined the app 🚀" },
];

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dummyPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
});
