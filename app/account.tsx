import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageSourcePropType,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { API } from "@/services/api";
import axios from "axios";

// --- BottomIcon Component ---
interface BottomIconProps {
  imageSource: ImageSourcePropType;
  onPress: () => void;
  active: boolean;
}

const BottomIcon = ({ imageSource, onPress, active }: BottomIconProps) => (
  <TouchableOpacity style={styles.bottomIconContainer} onPress={onPress}>
    {active && <View style={styles.activeIndicator} />}
    <Image
      source={imageSource}
      style={[
        styles.bottomIconImage,
        { tintColor: active ? "#4caf50" : "#666" },
      ]}
      resizeMode="contain"
    />
  </TouchableOpacity>
);

export default function AccountScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password] = useState("**********");
  const [loading, setLoading] = useState(true); // ✅ Loading state

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      setLoading(true); // ✅ Loading shuru
      const userId = await AsyncStorage.getItem("userId");
      console.log(userId, "useridddddddd");

      if (!userId) {
        Alert.alert("Error", "User not found");
        return;
      }

      const res = await axios.get(`${API}/user/${userId}`);
      setFullName(res.data.name);
      setEmail(res.data.email);
      console.log(res, "resssssssssssssssss");
    } catch (error: any) {
      console.log("ERROR:", error.response?.data || error.message);
    } finally {
      setLoading(false); // ✅ Loading band
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account</Text>
      </View>

      {/* ✅ Loading State */}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={styles.loadingText}>Getting user details...</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Avatar */}
          <View style={styles.avatarSection}>
            <Ionicons name="person-circle" size={100} color="black" />
            <Text style={styles.avatarLabel}>{fullName}</Text>
          </View>

          {/* Inputs (READ ONLY) */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={fullName}
                editable={false}
              />
            </View>

            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={email}
                editable={false}
              />
            </View>

            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                value={password}
                secureTextEntry
                editable={false}
              />
            </View>
          </View>
        </ScrollView>
      )}

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <BottomIcon
          imageSource={require("../assets/images/home.png")}
          onPress={() => router.push("/estimatesolar-generation")}
          active={false}
        />
        <BottomIcon
          imageSource={require("../assets/images/bar-chart.png")}
          onPress={() => router.push("/stats")}
          active={false}
        />
        <BottomIcon
          imageSource={require("../assets/images/clock.png")}
          onPress={() => router.push("/usage")}
          active={false}
        />
        <BottomIcon
          imageSource={require("../assets/images/user.png")}
          onPress={() => router.push("/profile")}
          active={true}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  // ✅ Loading styles
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 75, // bottom bar ka space
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    marginTop: 30,
    paddingBottom: 10,
  },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 22, fontWeight: "bold", marginLeft: 10 },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 120,
  },
  avatarSection: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  },
  avatarLabel: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 5,
  },
  inputGroup: { marginBottom: 40 },
  inputLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
    marginTop: 15,
  },
  inputWrapper: {
    backgroundColor: "#F9F9F9",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 45,
    justifyContent: "center",
  },
  input: { fontSize: 14, color: "#666" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 75,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    elevation: 20,
  },
  bottomIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    width: 60,
  },
  bottomIconImage: { width: 26, height: 26 },
  activeIndicator: {
    position: "absolute",
    top: 0,
    width: 35,
    height: 3,
    backgroundColor: "#4caf50",
    borderRadius: 2,
  },
});