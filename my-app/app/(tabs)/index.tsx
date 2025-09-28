import React, { useState, useRef } from "react";
import {
  View,
  FlatList,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Video } from "expo-av";

const screenWidth = Dimensions.get("window").width;
const postSize = screenWidth / 3 - 8;

const generatePosts = (startId, count = 9) => {
  const posts = [];
  for (let i = startId; i < startId + count; i++) {
    posts.push({
      id: i.toString(),
      user: `User${i}`,
      avatar: `https://i.pravatar.cc/100?img=${i}`,
      image: `https://picsum.photos/200/200?random=${i}`,
      live: i % 4 === 0,
      video: i % 4 === 0 ? "https://www.w3schools.com/html/mov_bbb.mp4" : null,
    });
  }
  return posts;
};

export default function HomePage({ navigation }) {
  const [posts, setPosts] = useState(generatePosts(1, 18));
  const [muted, setMuted] = useState(true);

  const loadMorePosts = () => {
    const newPosts = generatePosts(posts.length + 1, 9);
    setPosts([...posts, ...newPosts]);
  };

  const toggleMute = () => setMuted(!muted);

  const renderPost = ({ item }) => (
    <TouchableOpacity
      style={styles.postCard}
      onPress={() => navigation.navigate("PostDetail", { post: item })}
    >
      {item.live && item.video ? (
        <Video
          source={{ uri: item.video }}
          style={styles.postImage}
          isLooping
          shouldPlay
          resizeMode="cover"
          isMuted={muted} // default muted
        />
      ) : (
        <Image source={{ uri: item.image }} style={styles.postImage} />
      )}

      {/* Profile avatar */}
      <View style={styles.avatarContainer}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
      </View>

      {/* LIVE badge */}
      {item.live && (
        <TouchableOpacity style={styles.liveBadge} onPress={toggleMute}>
          <Image
            source={{
              uri: muted
                ? "https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
                : "https://cdn-icons-png.flaticon.com/512/1828/1828919.png",
            }}
            style={styles.liveIcon}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        numColumns={3}
        renderItem={renderPost}
        onEndReached={loadMorePosts}
        onEndReachedThreshold={0.5}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 4 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fefefe" },
  postCard: {
    width: postSize,
    height: postSize,
    margin: 4,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 5,
  },
  postImage: { width: "100%", height: "100%" },

  avatarContainer: {
    position: "absolute",
    top: 6,
    left: 6,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#fff",
    overflow: "hidden",
  },
  avatar: { width: "100%", height: "100%", borderRadius: 16 },

  liveBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
  },
  liveIcon: { width: "100%", height: "100%" },
});
