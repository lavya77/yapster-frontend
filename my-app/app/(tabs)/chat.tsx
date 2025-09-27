import { View, FlatList, TextInput, Button, StyleSheet, Text } from "react-native";
import { useState } from "react";
import MessageItem from "../../components/MessageItem";

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: "1", sender: "Ravi", text: "Hey there!" },
    { id: "2", sender: "Anita", text: "Hello! 😊" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessage = { id: Date.now().toString(), sender: "You", text: input };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <View style={styles.container}>
      <FlatList data={messages} keyExtractor={(item) => item.id} renderItem={({ item }) => <MessageItem message={item} />} />
      <View style={styles.inputRow}>
        <TextInput value={input} onChangeText={setInput} placeholder="Type a message" style={styles.input} />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  inputRow: { flexDirection: "row", padding: 10, borderTopWidth: 1, borderColor: "#ddd" },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 8, marginRight: 10 },
});
