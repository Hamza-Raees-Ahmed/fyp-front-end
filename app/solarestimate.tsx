import { useRouter, useLocalSearchParams, router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { API } from "../services/api";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SolarSystemEstimate() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true); // ✅ Loading state
  const [highlightBack, setHighlightBack] = useState(false);

  useEffect(() => {
    fetchEstimate();
  }, []);

  const fetchEstimate = async () => {
    try {
      setLoading(true);
      const userId = await AsyncStorage.getItem("userId");
      const res = await axios.get(`${API}/solar/solar-estimate/${userId}`);
      console.log("DB RESPONSE:", res.data);
      setData(res.data);
    } catch (err) {
      console.log("FETCH ERROR:", err);
    } finally {
      setLoading(false); // ✅ success ya error dono mein band
    }
  };

  return (
    <View style={styles.container}>

      {/* ✅ Loading State — data aane tak spinner dikhao */}
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#16A34A" />
          <Text style={styles.loadingText}>Calculating your solar estimate...</Text>
        </View>
      ) : (
        <>
          {/* CONTENT */}
          <View style={styles.content}>
            {/* CARD 1 */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Solar system estimate</Text>
                <Image
                  source={require("../assets/images/login.png")}
                  style={styles.cardIcon}
                />
              </View>
              <View style={styles.divider} />
              <View style={styles.rows}>
                <Text style={styles.rowText}>
                  Recommended panels:{" "}
                  <Text style={styles.value}>{data?.panels ?? "--"}</Text>
                </Text>
                <Text style={styles.rowText}>
                  System size:{" "}
                  <Text style={styles.value}>
                    {Number(data?.system_size_kw ?? 0).toFixed(1)} kwh
                  </Text>
                </Text>
                <Text style={styles.rowText}>
                  Expected monthly output:{" "}
                  <Text style={styles.value}>
                    {Number(data?.monthly_output ?? 0).toFixed(1)} kwh
                  </Text>
                </Text>
                <Text style={styles.rowText}>
                  Estimated Monthly savings:{" "}
                  <Text style={styles.value}>{data?.savings ?? "--"}</Text>
                </Text>
              </View>
            </View>

            {/* CARD 2 */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>ROI estimate</Text>
                <Image
                  source={require("../assets/images/login.png")}
                  style={styles.cardIcon}
                />
              </View>
              <View style={styles.divider} />
              <View style={styles.rows}>
                <Text style={styles.rowText}>
                  Installation cost Rs:{" "}
                  <Text style={styles.value}>
                    {Number(data?.installation_cost ?? 0).toFixed(1)}
                  </Text>
                </Text>
                <Text style={styles.rowText}>
                  Monthly savings Rs:{" "}
                  <Text style={styles.value}>
                    {Number(data?.savings ?? 0).toFixed(1)}
                  </Text>
                </Text>
                <Text style={styles.rowText}>
                  Payback period:{" "}
                  <Text style={styles.value}>
                    {Number(data?.payback_years ?? 0).toFixed(1)} Years
                  </Text>
                </Text>
              </View>
            </View>
          </View>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, highlightBack && styles.backButtonActive]}
              onPress={() => {
                setHighlightBack(false);
                router.push("/welcome");
              }}
            >
              <Text style={styles.buttonText}>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              onPress={() => {
                setHighlightBack(false);
                router.push("/welcome");
              }}
            >
              <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* FOOTER */}
      <View style={styles.footer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 16,
  },

  // ✅ Loading styles
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: "600",
    color: "#555",
    textAlign: "center",
  },

  content: {
    flexGrow: 1,
    paddingTop: 50,
    gap: 20,
    paddingBottom: 140,
  },
  card: {
    backgroundColor: "#ECEFF1",
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    minHeight: 240,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
    lineHeight: 22,
  },
  cardIcon: {
    width: 44,
    height: 44,
    resizeMode: "contain",
  },
  divider: {
    height: 1,
    backgroundColor: "#9CA3AF",
    marginTop: 10,
    marginBottom: 16,
    marginHorizontal: -20,
  },
  rows: {
    gap: 12,
  },
  rowText: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 22,
    color: "#111827",
  },
  value: {
    color: "#16A34A",
    fontWeight: "700",
  },
  buttonRow: {
    position: "absolute",
    bottom: 50,
    right: 16,
    flexDirection: "row",
    gap: 10,
  },
  button: {
    width: 110,
    height: 44,
    backgroundColor: "#000000",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 34,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13.5,
    fontWeight: "600",
  },
  backButtonActive: {
    borderWidth: 2,
    borderColor: "#25eb39",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#E5E7EB",
    borderTopWidth: 0.5,
    borderTopColor: "#9CA3AF",
  },
});