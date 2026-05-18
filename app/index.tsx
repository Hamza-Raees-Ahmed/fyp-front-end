import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API } from "../services/api";

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state

  // ── Email validation ───────────────────────────────────────────────────────
  const validateEmail = (text: string) => {
    setEmail(text);
    const regex = /\S+@\S+\.\S+/;
    if (text.length > 0 && !regex.test(text)) {
      setEmailError("Invalid email syntax");
    } else {
      setEmailError("");
    }
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Fields", "Please enter your email and password.");
      return;
    }

    if (emailError) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true); // ✅ Loading shuru

      const response = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      const username = response.data.username;
      const userId = response.data.id;

      await AsyncStorage.setItem("userId", String(userId));
      await AsyncStorage.setItem("username", username);

      const welcomeKey = `hasSeenWelcome_${userId}`;
      const hasSeenWelcome = await AsyncStorage.getItem(welcomeKey);

      setLoading(false); // ✅ Loading band redirect se pehle

      if (hasSeenWelcome === "true") {
        router.replace("/estimatesolar-generation");
      } else {
        await AsyncStorage.setItem(welcomeKey, "true");
        router.replace({
          pathname: "/welcome",
          params: {
            username: String(username),
            userId: String(userId),
          },
        });
      }

    } catch (err: any) {
      setLoading(false); // ✅ Error pe loading band
      const status = err?.response?.status;
      const detail = err?.response?.data?.detail;

      if (status === 401 || status === 400 || status === 404) {
        Alert.alert("Login Failed", "Username or password is incorrect.");
      } else if (detail) {
        Alert.alert("Login Failed", detail);
      } else {
        Alert.alert("Error", "Could not connect to server. Please try again.");
      }
    }
  };

  return (
    <View style={styles.container}>

      {/* ✅ Loading Modal */}
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#7ED321" />
            <Text style={styles.loadingText}>Logging in...</Text>
          </View>
        </View>
      </Modal>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          AI Powered{"\n"}Solar Energy{"\n"}Optimizer
        </Text>
        <Image
          source={require("../assets/images/login.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* CARD */}
      <View style={styles.card}>
        <Text style={styles.loginText}>Login to Continue!</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter Email"
          style={[styles.input, emailError ? styles.inputError : null]}
          value={email}
          onChangeText={validateEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading} // ✅ loading mein disable
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          editable={!loading} // ✅ loading mein disable
        />

        <Text style={styles.signup}>
          Don't have an account?{" "}
          <Text style={styles.signupLink} onPress={() => router.replace("/signup")}>
            Sign up
          </Text>
        </Text>

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.6 }]}
          onPress={handleLogin}
          disabled={loading} // ✅ loading mein button disable
        >
          <Text style={styles.buttonText}>
            {loading ? "Please wait..." : "Login"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: "#7ED321" },
  header:         { height: "35%", paddingTop: 70, paddingHorizontal: 24 },
  title:          { color: "#FFFFFF", fontSize: 28, fontWeight: "800", lineHeight: 34, width: "65%" },
  image:          { position: "absolute", right: -28, bottom: -90, width: 260, height: 260, transform: [{ scale: 1.2 }], zIndex: 10 },
  card:           { flex: 1, backgroundColor: "#F7F7F7", borderTopLeftRadius: 35, borderTopRightRadius: 35, paddingHorizontal: 24, paddingTop: 140 },
  loginText:      { textAlign: "center", fontSize: 20, fontWeight: "700", marginBottom: 25 },
  label:          { fontSize: 14, fontWeight: "700", marginBottom: 6, color: "#000" },
  input:          { height: 45, borderWidth: 1, borderColor: "#7ED321", borderRadius: 30, paddingHorizontal: 18, marginBottom: 18, backgroundColor: "#FFF" },
  inputError:     { borderColor: "#FF3B30" },
  errorText:      { color: "#FF3B30", fontSize: 12, marginTop: -15, marginBottom: 10, marginLeft: 15 },
  signup:         { textAlign: "center", fontSize: 12, color: "#777", marginTop: 5 },
  signupLink:     { color: "#7ED321", fontWeight: "600" },
  button:         { marginTop: 30, alignSelf: "center", backgroundColor: "#FFFFFF", paddingVertical: 12, paddingHorizontal: 45, borderRadius: 30, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 6 },
  buttonText:     { fontWeight: "700", fontSize: 14, color: "#000" },

  // ✅ Loading styles
  loadingOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  loadingBox:     { backgroundColor: "#fff", borderRadius: 16, padding: 30, alignItems: "center", elevation: 10 },
  loadingText:    { marginTop: 10, fontSize: 15, fontWeight: "600", color: "#333" },
});