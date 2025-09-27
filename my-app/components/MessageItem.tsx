import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Message = {
  id: string;
  sender: string;
  text: string;
};

export default function MessageItem({ message }: { message: Message }) {
  return (
    <View style={styles.message}>
      <Text style={styles.sender}>{message.sender}: </Text>
      <Text style={styles.text}>{message.text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  message: { flexDirection: "row", padding: 8, borderBottomWidth: 1, borderColor: "#eee" },
  sender: { fontWeight: "bold", marginRight: 5 },
  text: { flexShrink: 1 },
});
