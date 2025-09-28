import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

const groups = [
  { id: "1", name: "Study Group" },
  { id: "2", name: "Music Lovers" },
  { id: "3", name: "Gaming Clan" },
];

export default function Groups() {
  const renderGroup = ({ item }: { item: typeof groups[0] }) => (
    <TouchableOpacity style={styles.groupCard}>
      <Text style={styles.groupName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={groups}
        keyExtractor={(item) => item.id}
        renderItem={renderGroup}
        contentContainerStyle={{ padding: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  groupCard: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  groupName: { fontSize: 16, fontWeight: "bold" },
});
