// app/PostPage.tsx
import { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

type Post = {
  id: string;
  image: string;
  caption: string;
  likes: number;
  liked: boolean;
  timestamp: string;
  username: string;
};

export default function PostPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // pick image from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // handle post
  const handlePost = () => {
    if (!selectedImage) return;

    const newPost: Post = {
      id: Date.now().toString(),
      image: selectedImage,
      caption,
      likes: 0,
      liked: false,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      username: "lavvya", // fake username for now
    };

    setPosts([newPost, ...posts]);
    setSelectedImage(null);
    setCaption("");
  };

  // toggle like
  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <Ionicons name="person-circle" size={40} color="#555" />
        <View>
          <Text style={styles.username}>{item.username}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
      </View>

      {/* Image */}
      <Image source={{ uri: item.image }} style={styles.postImage} />

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => toggleLike(item.id)}>
          <Ionicons
            name={item.liked ? "heart" : "heart-outline"}
            size={26}
            color={item.liked ? "red" : "#333"}
          />
        </TouchableOpacity>
        <Ionicons name="chatbubble-outline" size={24} color="#333" />
        <Ionicons name="paper-plane-outline" size={24} color="#333" />
      </View>

      {/* Likes */}
      <Text style={styles.likes}>{item.likes} likes</Text>

      {/* Caption */}
      {item.caption ? (
        <Text style={styles.caption}>
          <Text style={styles.username}>{item.username} </Text>
          {item.caption}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Create Post Section */}
      <View style={styles.createCard}>
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          <Ionicons name="image-outline" size={20} color="#fff" />
          <Text style={styles.pickText}>
            {selectedImage ? "Change Image" : "Pick an Image"}
          </Text>
        </TouchableOpacity>

        {selectedImage && (
          <Image source={{ uri: selectedImage }} style={styles.previewImage} />
        )}

        <TextInput
          style={styles.input}
          placeholder="Write a caption..."
          value={caption}
          onChangeText={setCaption}
          multiline
        />

        <TouchableOpacity
          style={[
            styles.postButton,
            !selectedImage && { backgroundColor: "#bbb" },
          ]}
          onPress={handlePost}
          disabled={!selectedImage}
        >
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Feed */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f5f5f5",
  },
  createCard: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imagePicker: {
    flexDirection: "row",
    gap: 6,
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  pickText: {
    color: "#fff",
    fontWeight: "600",
  },
  previewImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#fafafa",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10,
    fontSize: 15,
  },
  postButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  postButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  postCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 10,
  },
  username: {
    fontWeight: "bold",
  },
  timestamp: {
    fontSize: 12,
    color: "#777",
  },
  postImage: {
    width: "100%",
    height: 280,
  },
  actions: {
    flexDirection: "row",
    gap: 14,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  likes: {
    fontWeight: "bold",
    paddingHorizontal: 10,
  },
  caption: {
    paddingHorizontal: 10,
    marginTop: 4,
    marginBottom: 10,
  },
});
