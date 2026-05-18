import { router } from "expo-router";
import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API } from "../services/api.js";

const { width } = Dimensions.get("window");

export default function SignUpScreen() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state

  const handleSignUp = async () => {
    if (!username || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      setLoading(true); // ✅ Loading shuru

      const response = await axios.post(`${API}/auth/signup`, {
        username,
        email,
        password,
      });

      console.log("Signup Success:", response.data);

      setUsername("");
      setEmail("");
      setPassword("");

      Alert.alert("Success 🚀", "Account created successfully!");

      setTimeout(() => {
        setLoading(false); // ✅ Loading band
        router.replace("/");
      }, 500);

    } catch (error) {
      const err = error as AxiosError;
      setLoading(false); // ✅ Error pe bhi loading band
      console.log("Signup Error:", err.response?.data || err.message);
      Alert.alert(
        "Signup Failed",
        (err.response?.data as any)?.detail || "Something went wrong"
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>

      {/* ✅ Loading Modal — signup ke dauran dikhega */}
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#7ED321" />
            <Text style={styles.loadingText}>Creating account...</Text>
          </View>
        </View>
      </Modal>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>
            AI Powered{"\n"}Solar Energy Optimizer
          </Text>
          <Image
            source={require("../assets/images/login.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* CARD */}
        <ScrollView contentContainerStyle={styles.card}>
          <Text style={styles.heading}>Sign up to Continue!</Text>

          <Text style={styles.label}>Username</Text>
          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            editable={!loading} // ✅ loading mein input disable
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            editable={!loading}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
            editable={!loading}
          />

          <Text style={styles.signInText}>
            Already have an account?{" "}
            <Text
              style={styles.signInLink}
              onPress={() => router.push("/")}
            >
              Log in
            </Text>
          </Text>

          {/* ✅ Button — loading mein disabled */}
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.6 }]}
            onPress={handleSignUp}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Please wait..." : "Sign up"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },

  // ✅ Loading overlay styles
  loadingOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    gap: 12,
    elevation: 10,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },

  header: {
    backgroundColor: "#7ED321",
    height: "33%",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    width: "65%",
  },
  image: {
    width: 260,
    height: 260,
    position: "absolute",
    right: -28,
    bottom: -80,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    marginTop: -30,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 24,
    paddingTop: 140,
  },
  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#7ED321",
    borderRadius: 25,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  signInText: {
    textAlign: "center",
    marginVertical: 10,
  },
  signInLink: {
    color: "#7ED321",
    fontWeight: "bold",
  },
  button: {
    marginTop: 30,
    alignSelf: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 45,
    borderRadius: 30,
    elevation: 6,
  },
  buttonText: {
    fontWeight: "700",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 45,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
});