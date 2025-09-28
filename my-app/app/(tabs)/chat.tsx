import { View, FlatList, TextInput, TouchableOpacity, StyleSheet, Text, Image } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

interface Message {
  id: string;
  sender: string;
  text: string;
}

export default function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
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

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.sender === "You";
    return (
      <View style={[styles.messageRow, isMe ? styles.myMessageRow : styles.otherMessageRow]}>
        {!isMe && (
          <Image
            source={{ uri: "https://i.pravatar.cc/40?u=" + item.sender }}
            style={styles.avatar}
          />
        )}
        <View style={[styles.messageBubble, isMe ? styles.myBubble : styles.otherBubble]}>
          {!isMe && <Text style={styles.sender}>{item.sender}</Text>}
          <Text style={[styles.messageText, isMe ? styles.myText : styles.otherText]}>
            {item.text}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Sidebar */}
      <View style={styles.sidebar}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/chat")}>
          <Ionicons name="chatbubbles" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/groups")}>
          <Ionicons name="people" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/profile")}>
          <Ionicons name="person-circle" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => router.push("/settings")}>
          <Ionicons name="settings" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Chat Section */}
      <View style={styles.chatContainer}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Image
            source={{ uri: "https://i.pravatar.cc/100?u=Anita" }}
            style={styles.topAvatar}
          />
          <Text style={styles.topName}>Anita</Text>
        </View>

        {/* Messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={{ padding: 10 }}
        />

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            style={styles.input}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#f5f5f5" },

  // Sidebar
  sidebar: {
    width: 60,
    backgroundColor: "#1e1e2f",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 20,
  },
  navButton: { marginVertical: 15 },

  // Chat Area
  chatContainer: { flex: 1, backgroundColor: "#fff" },

  // Top Bar
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e2f",
    padding: 12,
  },
  topAvatar: { width: 36, height: 36, borderRadius: 18, marginHorizontal: 10 },
  topName: { color: "white", fontSize: 16, fontWeight: "bold" },

  // Messages
  messageRow: { flexDirection: "row", marginVertical: 6, alignItems: "flex-end" },
  myMessageRow: { justifyContent: "flex-end", alignSelf: "flex-end" },
  otherMessageRow: { justifyContent: "flex-start", alignSelf: "flex-start" },

  avatar: { width: 32, height: 32, borderRadius: 16, marginRight: 8 },

  messageBubble: { maxWidth: "70%", padding: 10, borderRadius: 12 },
  myBubble: { backgroundColor: "#0078fe", borderTopRightRadius: 0 },
  otherBubble: { backgroundColor: "#e5e5ea", borderTopLeftRadius: 0 },
  sender: { fontSize: 12, fontWeight: "bold", color: "#555", marginBottom: 3 },
  messageText: { fontSize: 15 },
  myText: { color: "#fff" },
  otherText: { color: "#000" },

  // Input
  inputRow: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: "#0078fe",
    padding: 10,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
});
